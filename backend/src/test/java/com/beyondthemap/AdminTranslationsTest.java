package com.beyondthemap;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Admin editing of translations: GET returns the stored translation in the shape of the
 * frontend translation files, PUT replaces the translation of one destination only, and a
 * translation that does not match the English content is rejected without saving anything.
 * Uses its own in-memory database, because it changes Japan, which other tests read.
 * Each test runs in a transaction that is rolled back (MockMvc runs on the test thread), so the
 * tests start from the seeded translations in any order.
 */
@SpringBootTest(properties = "spring.datasource.url="
        + "jdbc:h2:mem:admin-translations;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DEFAULT_NULL_ORDERING=HIGH")
@AutoConfigureMockMvc
@ActiveProfiles("dev")
@Transactional
class AdminTranslationsTest {

    private static final String JAPAN_RO = "/api/admin/destinations/japan/translations/ro";

    @Autowired
    MockMvc mvc;

    @Autowired
    ObjectMapper json;

    @Autowired
    JdbcTemplate jdbc;

    // The JSON has no charset parameter, so getContentAsString() would decode it as ISO-8859-1
    // and garble the Romanian letters. Jackson writes UTF-8.
    private String getJson(String url) throws Exception {
        return mvc.perform(get(url).with(httpBasic("admin", "change-me")))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
    }

    private int count(String table, String destinationFilterSql) {
        return jdbc.queryForObject("SELECT COUNT(*) FROM " + table + " t " + destinationFilterSql, Integer.class);
    }

    /** Translation rows (of all four tables) that do not belong to Japan. */
    private int otherDestinationRows() {
        String notJapan = "(SELECT id FROM destination WHERE slug <> 'japan')";
        return count("destination_translation", "WHERE t.destination_id IN " + notJapan)
                + count("place_translation", "JOIN place p ON p.id = t.place_id WHERE p.destination_id IN " + notJapan)
                + count("activity_translation", "JOIN activity a ON a.id = t.activity_id JOIN place p ON p.id = a.place_id "
                        + "WHERE p.destination_id IN " + notJapan)
                + count("image_translation", "JOIN image i ON i.id = t.image_id JOIN place p ON p.id = i.place_id "
                        + "WHERE p.destination_id IN " + notJapan);
    }

    @Test
    void returnsTheStoredTranslationInTheShapeOfTheTranslationFiles() throws Exception {
        mvc.perform(get(JAPAN_RO).with(httpBasic("admin", "change-me")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Japonia"))
                .andExpect(jsonPath("$.tagline", startsWith("Nopți de neon")))
                // Keyed by place slug, activity rank and gallery position, like src/data/ro/japan.ts.
                .andExpect(jsonPath("$.places.kyoto.activities.2.title").value("Pădurea de bambus Arashiyama și Tenryu-ji"))
                .andExpect(jsonPath("$.places.kyoto.gallery", contains(nullValue(), nullValue(), is("Pădurea de bambus Arashiyama"),
                        is("Gion la apus"), is("Kinkaku-ji, Pavilionul de Aur"), is("Ceremonia ceaiului"))))
                // Names that stay English are left out, not sent as null.
                .andExpect(jsonPath("$.places.tokyo.name").doesNotExist())
                .andExpect(jsonPath("$.places.tokyo.activities.4.title").doesNotExist())
                .andExpect(jsonPath("$.places.tokyo.activities.4.description", startsWith("Mergi desculț")));
    }

    @Test
    void savingReplacesTheTranslationOfOneDestinationOnly() throws Exception {
        int otherRowsBefore = otherDestinationRows();

        ObjectNode body = (ObjectNode) json.readTree(getJson(JAPAN_RO));
        body.put("tagline", "Tagline nou");
        ObjectNode places = (ObjectNode) body.get("places");
        // Tokyo is removed from the translation: it shows English afterwards.
        places.remove("tokyo");
        ObjectNode kyoto = (ObjectNode) places.get("kyoto");
        kyoto.put("name", "Kioto");
        // First caption back to English (null), second one changed.
        ArrayNode gallery = kyoto.putArray("gallery");
        gallery.addNull();
        gallery.add("Porțile torii din Fushimi Inari");

        mvc.perform(put(JAPAN_RO).with(httpBasic("admin", "change-me"))
                        .contentType(MediaType.APPLICATION_JSON).content(json.writeValueAsString(body)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.tagline").value("Tagline nou"))
                .andExpect(jsonPath("$.places.tokyo").doesNotExist())
                .andExpect(jsonPath("$.places.kyoto.name").value("Kioto"))
                .andExpect(jsonPath("$.places.kyoto.gallery", contains(nullValue(), is("Porțile torii din Fushimi Inari"))));

        // The public API shows the edit, with English wherever the translation is now empty.
        mvc.perform(get("/api/destinations/japan").param("lang", "ro"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Japonia"))
                .andExpect(jsonPath("$.tagline").value("Tagline nou"))
                .andExpect(jsonPath("$.places[0].slug").value("tokyo"))
                .andExpect(jsonPath("$.places[0].description", startsWith("A city of")))
                .andExpect(jsonPath("$.places[1].name").value("Kioto"));
        mvc.perform(get("/api/destinations/japan/places/kyoto").param("lang", "ro"))
                .andExpect(jsonPath("$.gallery[*].caption", contains("Kyoto", "Porțile torii din Fushimi Inari",
                        "Arashiyama Bamboo Grove", "Gion at dusk", "Kinkaku-ji, the Golden Pavilion", "Tea ceremony")))
                .andExpect(jsonPath("$.activities[1].title").value("Pădurea de bambus Arashiyama și Tenryu-ji"));

        // Other destinations keep every translation row.
        assertThat(otherDestinationRows()).isEqualTo(otherRowsBefore);
    }

    @Test
    void aTranslationThatDoesNotMatchTheEnglishContentIsRejectedAndNothingIsSaved() throws Exception {
        String before = getJson(JAPAN_RO);

        String longName = "x".repeat(201);
        String body = """
                {"tagline":"Should not be saved",
                 "places":{
                   "atlantis":{"description":"No such place"},
                   "kyoto":{"name":"%s","activities":{"9":{"title":"No such rank"}},
                            "gallery":["a","b","c","d","e","f","g"]}}}
                """.formatted(longName);
        mvc.perform(put(JAPAN_RO).with(httpBasic("admin", "change-me"))
                        .contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.problems", hasSize(4)))
                .andExpect(jsonPath("$.problems", hasItem(containsString("no place with slug \"atlantis\""))))
                .andExpect(jsonPath("$.problems", hasItem(containsString("no activity with rank 9"))))
                .andExpect(jsonPath("$.problems", hasItem(containsString("7 gallery captions"))))
                .andExpect(jsonPath("$.problems", hasItem(containsString("name is 201 characters (max 200)"))));

        assertThat(json.readTree(getJson(JAPAN_RO))).isEqualTo(json.readTree(before));
    }

    @Test
    void englishUnknownDestinationsAndAnonymousCallsAreRejected() throws Exception {
        // English is the base content, edited with PUT /api/admin/destinations/{slug}.
        mvc.perform(get("/api/admin/destinations/japan/translations/en").with(httpBasic("admin", "change-me")))
                .andExpect(status().isBadRequest());
        mvc.perform(get("/api/admin/destinations/japan/translations/xx").with(httpBasic("admin", "change-me")))
                .andExpect(status().isBadRequest());
        mvc.perform(get("/api/admin/destinations/atlantis/translations/ro").with(httpBasic("admin", "change-me")))
                .andExpect(status().isNotFound());
        mvc.perform(get(JAPAN_RO)).andExpect(status().isUnauthorized());
        mvc.perform(put(JAPAN_RO).contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isUnauthorized());
    }
}
