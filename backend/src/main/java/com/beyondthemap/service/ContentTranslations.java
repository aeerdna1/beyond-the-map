package com.beyondthemap.service;

import com.beyondthemap.model.TripInquiry.Lang;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/**
 * Reads and writes translated destination content (V4 translation tables). English lives in
 * the base tables, so for English nothing is queried. Each lookup loads all rows for one
 * destination (or all destination rows for the list) in a fixed number of queries, never one
 * per item; a write replaces the rows of one destination in a fixed number of batches.
 */
@Repository
public class ContentTranslations {

    public record DestinationText(String name, String tagline, String description, String bestTimeToVisit) {
    }

    public record PlaceText(String name, String description, String funFact) {
    }

    public record ActivityText(String title, String description) {
    }

    /** Translated texts keyed by the id of the English row. Missing keys mean "use English". */
    public record Texts(Map<Long, DestinationText> destinations, Map<Long, PlaceText> places,
                        Map<Long, ActivityText> activities, Map<Long, String> captions) {

        // Collections.emptyMap() rather than Map.of(): Map.of().get(null) throws, and a row that
        // is not saved yet has a null id.
        public static final Texts NONE = new Texts(Collections.emptyMap(), Collections.emptyMap(),
                Collections.emptyMap(), Collections.emptyMap());
    }

    private final NamedParameterJdbcTemplate jdbc;

    public ContentTranslations(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** Destination-level texts for every destination (used by the list endpoint). */
    public Texts forAllDestinations(Lang lang) {
        if (lang == Lang.EN) return Texts.NONE;
        return new Texts(destinationTexts("", Map.of("lang", lang.code())),
                Collections.emptyMap(), Collections.emptyMap(), Collections.emptyMap());
    }

    /** All texts of one destination: the destination itself, its places, their top 5 and gallery captions. */
    public Texts forDestination(long destinationId, Lang lang) {
        if (lang == Lang.EN) return Texts.NONE;
        Map<String, Object> p = Map.of("lang", lang.code(), "d", destinationId);

        Map<Long, PlaceText> places = new HashMap<>();
        jdbc.query("""
                SELECT t.place_id, t.name, t.description, t.fun_fact
                FROM place_translation t JOIN place p ON p.id = t.place_id
                WHERE t.lang = :lang AND p.destination_id = :d
                """, p, rs -> {
            places.put(rs.getLong(1), new PlaceText(rs.getString(2), rs.getString(3), rs.getString(4)));
        });

        Map<Long, ActivityText> activities = new HashMap<>();
        jdbc.query("""
                SELECT t.activity_id, t.title, t.description
                FROM activity_translation t
                JOIN activity a ON a.id = t.activity_id
                JOIN place p ON p.id = a.place_id
                WHERE t.lang = :lang AND p.destination_id = :d
                """, p, rs -> {
            activities.put(rs.getLong(1), new ActivityText(rs.getString(2), rs.getString(3)));
        });

        Map<Long, String> captions = new HashMap<>();
        jdbc.query("""
                SELECT t.image_id, t.caption
                FROM image_translation t
                JOIN image i ON i.id = t.image_id
                JOIN place p ON p.id = i.place_id
                WHERE t.lang = :lang AND p.destination_id = :d
                """, p, rs -> {
            captions.put(rs.getLong(1), rs.getString(2));
        });

        return new Texts(destinationTexts(" AND destination_id = :d", p), places, activities, captions);
    }

    /**
     * Replaces every translation of one destination in one language (the destination itself,
     * its places, their top 5 and gallery captions) with the given texts. Translations of other
     * destinations and other languages are not touched. The maps are keyed by the id of the
     * English row, like the result of forDestination; the caller makes sure the ids belong to
     * this destination.
     */
    @Transactional
    public void replaceForDestination(long destinationId, Lang lang, Texts texts) {
        if (lang == Lang.EN) {
            throw new IllegalArgumentException("English is the base content, it has no translation rows");
        }
        Map<String, Object> p = Map.of("lang", lang.code(), "d", destinationId);
        jdbc.update("""
                DELETE FROM image_translation WHERE lang = :lang AND image_id IN (
                    SELECT i.id FROM image i JOIN place p ON p.id = i.place_id WHERE p.destination_id = :d)
                """, p);
        jdbc.update("""
                DELETE FROM activity_translation WHERE lang = :lang AND activity_id IN (
                    SELECT a.id FROM activity a JOIN place p ON p.id = a.place_id WHERE p.destination_id = :d)
                """, p);
        jdbc.update("""
                DELETE FROM place_translation WHERE lang = :lang AND place_id IN (
                    SELECT id FROM place WHERE destination_id = :d)
                """, p);
        jdbc.update("DELETE FROM destination_translation WHERE lang = :lang AND destination_id = :d", p);

        String l = lang.code();
        batch("INSERT INTO destination_translation (destination_id, lang, name, tagline, description, best_time_to_visit) "
                        + "VALUES (:id, :lang, :name, :tagline, :description, :best)",
                texts.destinations().entrySet().stream().map(e -> new MapSqlParameterSource()
                        .addValue("id", e.getKey()).addValue("lang", l)
                        .addValue("name", e.getValue().name()).addValue("tagline", e.getValue().tagline())
                        .addValue("description", e.getValue().description())
                        .addValue("best", e.getValue().bestTimeToVisit())).toArray(SqlParameterSource[]::new));
        batch("INSERT INTO place_translation (place_id, lang, name, description, fun_fact) "
                        + "VALUES (:id, :lang, :name, :description, :funFact)",
                texts.places().entrySet().stream().map(e -> new MapSqlParameterSource()
                        .addValue("id", e.getKey()).addValue("lang", l)
                        .addValue("name", e.getValue().name()).addValue("description", e.getValue().description())
                        .addValue("funFact", e.getValue().funFact())).toArray(SqlParameterSource[]::new));
        batch("INSERT INTO activity_translation (activity_id, lang, title, description) "
                        + "VALUES (:id, :lang, :title, :description)",
                texts.activities().entrySet().stream().map(e -> new MapSqlParameterSource()
                        .addValue("id", e.getKey()).addValue("lang", l)
                        .addValue("title", e.getValue().title())
                        .addValue("description", e.getValue().description())).toArray(SqlParameterSource[]::new));
        batch("INSERT INTO image_translation (image_id, lang, caption) VALUES (:id, :lang, :caption)",
                texts.captions().entrySet().stream().map(e -> new MapSqlParameterSource()
                        .addValue("id", e.getKey()).addValue("lang", l)
                        .addValue("caption", e.getValue())).toArray(SqlParameterSource[]::new));
    }

    private void batch(String sql, SqlParameterSource[] rows) {
        if (rows.length > 0) jdbc.batchUpdate(sql, rows);
    }

    private Map<Long, DestinationText> destinationTexts(String extraWhere, Map<String, Object> params) {
        Map<Long, DestinationText> out = new HashMap<>();
        jdbc.query("SELECT destination_id, name, tagline, description, best_time_to_visit "
                + "FROM destination_translation WHERE lang = :lang" + extraWhere, params, rs -> {
            out.put(rs.getLong(1), new DestinationText(rs.getString(2), rs.getString(3), rs.getString(4), rs.getString(5)));
        });
        return out;
    }
}
