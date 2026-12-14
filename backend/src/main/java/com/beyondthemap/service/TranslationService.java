package com.beyondthemap.service;

import com.beyondthemap.dto.TranslationDtos.ActivityTranslationDto;
import com.beyondthemap.dto.TranslationDtos.DestinationTranslationDto;
import com.beyondthemap.dto.TranslationDtos.PlaceTranslationDto;
import com.beyondthemap.model.Activity;
import com.beyondthemap.model.Destination;
import com.beyondthemap.model.Image;
import com.beyondthemap.model.Place;
import com.beyondthemap.model.TripInquiry.Lang;
import com.beyondthemap.repository.DestinationRepository;
import com.beyondthemap.service.ContentTranslations.ActivityText;
import com.beyondthemap.service.ContentTranslations.DestinationText;
import com.beyondthemap.service.ContentTranslations.PlaceText;
import com.beyondthemap.service.ContentTranslations.Texts;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Admin editing of translated destination content. The admin works with the same keys as the
 * translation files in frontend/src/data/<lang>/ (place slug, activity rank, gallery position);
 * this service maps them to the ids of the English rows that the V4 tables reference.
 *
 * Edits are stored in the database only. R__seed_translations.sql replaces all translation rows
 * whenever it changes, so an edit made here must also be copied into the translation file
 * (the admin page offers it as a download) before the seed is regenerated.
 */
@Service
public class TranslationService {

    // Column sizes from V4__content_translations.sql; TEXT columns have no limit.
    // Same limits as frontend/scripts/generate-seed-sql.mjs.
    private static final int MAX_NAME = 200;
    private static final int MAX_TAGLINE = 500;
    private static final int MAX_BEST_TIME = 500;
    private static final int MAX_TITLE = 300;
    private static final int MAX_CAPTION = 500;

    private final DestinationRepository destinations;
    private final ContentTranslations translations;

    public TranslationService(DestinationRepository destinations, ContentTranslations translations) {
        this.destinations = destinations;
        this.translations = translations;
    }

    /**
     * Maps a path value to a translated language. English and unknown codes are rejected:
     * English is edited as base content, and the public fallback to English would hide typos.
     */
    public static Lang translatedLang(String code) {
        Optional<Lang> lang = java.util.Arrays.stream(Lang.values())
                .filter(l -> l != Lang.EN && l.code().equals(code))
                .findFirst();
        return lang.orElseThrow(() -> new BadRequestException("Unsupported translation language: " + code));
    }

    @Transactional(readOnly = true)
    public DestinationTranslationDto get(String slug, Lang lang) {
        Destination d = find(slug);
        Texts tx = translations.forDestination(d.getId(), lang);

        Map<String, PlaceTranslationDto> places = new LinkedHashMap<>();
        for (Place p : d.getPlaces()) {
            PlaceText pt = tx.places().get(p.getId());

            Map<Integer, ActivityTranslationDto> acts = new LinkedHashMap<>();
            for (Activity a : p.getActivities()) {
                ActivityText at = tx.activities().get(a.getId());
                if (at != null && hasText(at.title(), at.description())) {
                    acts.put(a.getRank(), new ActivityTranslationDto(blankToNull(at.title()), blankToNull(at.description())));
                }
            }

            // Captions follow the English order; trailing photos without a caption are left out.
            List<String> gallery = new ArrayList<>();
            for (Image im : p.getGallery()) {
                gallery.add(blankToNull(tx.captions().get(im.getId())));
            }
            while (!gallery.isEmpty() && gallery.get(gallery.size() - 1) == null) {
                gallery.remove(gallery.size() - 1);
            }

            PlaceTranslationDto dto = new PlaceTranslationDto(
                    pt == null ? null : blankToNull(pt.name()),
                    pt == null ? null : blankToNull(pt.description()),
                    pt == null ? null : blankToNull(pt.funFact()),
                    acts, gallery);
            if (!isEmpty(dto)) places.put(p.getSlug(), dto);
        }

        DestinationText dt = tx.destinations().get(d.getId());
        return new DestinationTranslationDto(
                dt == null ? null : blankToNull(dt.name()),
                dt == null ? null : blankToNull(dt.tagline()),
                dt == null ? null : blankToNull(dt.description()),
                dt == null ? null : blankToNull(dt.bestTimeToVisit()),
                places);
    }

    /**
     * Replaces the whole translation of one destination in one language. Anything left out
     * (or blank) shows English afterwards. Nothing is saved when a slug, rank or gallery
     * position does not exist in the English content, or a text is too long for its column.
     */
    @Transactional
    public DestinationTranslationDto replace(String slug, Lang lang, DestinationTranslationDto in) {
        Destination d = find(slug);
        List<String> problems = new ArrayList<>();

        Map<Long, DestinationText> dts = new HashMap<>();
        Map<Long, PlaceText> pts = new HashMap<>();
        Map<Long, ActivityText> ats = new HashMap<>();
        Map<Long, String> captions = new HashMap<>();

        if (in != null) {
            checkLen(problems, slug, "name", in.name(), MAX_NAME);
            checkLen(problems, slug, "tagline", in.tagline(), MAX_TAGLINE);
            checkLen(problems, slug, "bestTimeToVisit", in.bestTimeToVisit(), MAX_BEST_TIME);
            if (hasText(in.name(), in.tagline(), in.description(), in.bestTimeToVisit())) {
                dts.put(d.getId(), new DestinationText(blankToNull(in.name()), blankToNull(in.tagline()),
                        blankToNull(in.description()), blankToNull(in.bestTimeToVisit())));
            }

            Map<String, Place> placesBySlug = new HashMap<>();
            d.getPlaces().forEach(p -> placesBySlug.put(p.getSlug(), p));

            Map<String, PlaceTranslationDto> inPlaces = in.places() == null ? Map.of() : in.places();
            for (Map.Entry<String, PlaceTranslationDto> e : inPlaces.entrySet()) {
                String where = slug + "/" + e.getKey();
                Place p = placesBySlug.get(e.getKey());
                if (p == null) {
                    problems.add(where + ": no place with slug \"" + e.getKey() + "\" in " + slug);
                    continue;
                }
                PlaceTranslationDto pt = e.getValue();
                if (pt == null) continue;

                checkLen(problems, where, "name", pt.name(), MAX_NAME);
                if (hasText(pt.name(), pt.description(), pt.funFact())) {
                    pts.put(p.getId(), new PlaceText(blankToNull(pt.name()), blankToNull(pt.description()),
                            blankToNull(pt.funFact())));
                }

                Map<Integer, Activity> byRank = new HashMap<>();
                p.getActivities().forEach(a -> byRank.putIfAbsent(a.getRank(), a));
                Map<Integer, ActivityTranslationDto> inActs = pt.activities() == null ? Map.of() : pt.activities();
                for (Map.Entry<Integer, ActivityTranslationDto> ae : inActs.entrySet()) {
                    Activity a = byRank.get(ae.getKey());
                    if (a == null) {
                        problems.add(where + ": no activity with rank " + ae.getKey());
                        continue;
                    }
                    ActivityTranslationDto at = ae.getValue();
                    if (at == null) continue;
                    checkLen(problems, where + "#" + ae.getKey(), "title", at.title(), MAX_TITLE);
                    if (hasText(at.title(), at.description())) {
                        ats.put(a.getId(), new ActivityText(blankToNull(at.title()), blankToNull(at.description())));
                    }
                }

                List<String> inGallery = pt.gallery() == null ? List.of() : pt.gallery();
                List<Image> gallery = p.getGallery();
                if (inGallery.size() > gallery.size()) {
                    problems.add(where + ": " + inGallery.size() + " gallery captions, but the English gallery has "
                            + gallery.size() + " images");
                }
                for (int i = 0; i < Math.min(inGallery.size(), gallery.size()); i++) {
                    String c = inGallery.get(i);
                    checkLen(problems, where + " gallery[" + i + "]", "caption", c, MAX_CAPTION);
                    if (hasText(c)) captions.put(gallery.get(i).getId(), c);
                }
            }
        }

        if (!problems.isEmpty()) {
            throw new BadRequestException("The translation does not match the English content", problems);
        }
        translations.replaceForDestination(d.getId(), lang, new Texts(dts, pts, ats, captions));
        return get(slug, lang);
    }

    // ---- helpers -------------------------------------------------------

    private Destination find(String slug) {
        return destinations.findBySlug(slug)
                .orElseThrow(() -> new NotFoundException("Destination not found: " + slug));
    }

    private static void checkLen(List<String> problems, String where, String field, String v, int max) {
        if (v != null && v.length() > max) {
            problems.add(where + ": " + field + " is " + v.length() + " characters (max " + max + ")");
        }
    }

    private static boolean hasText(String... values) {
        for (String v : values) {
            if (v != null && !v.isBlank()) return true;
        }
        return false;
    }

    private static String blankToNull(String s) {
        return s == null || s.isBlank() ? null : s;
    }

    private static boolean isEmpty(PlaceTranslationDto p) {
        return p.name() == null && p.description() == null && p.funFact() == null
                && p.activities().isEmpty() && p.gallery().isEmpty();
    }
}
