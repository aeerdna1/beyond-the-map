package com.beyondthemap.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

import java.util.List;
import java.util.Map;

/**
 * Admin DTOs for the translated content of one destination in one language. The shape is the
 * same as the frontend type DestinationTranslation (frontend/src/types.ts) and the files in
 * frontend/src/data/<lang>/: places are keyed by slug, activities by rank and gallery captions
 * follow the English gallery order (null keeps the English caption). Empty values are left out
 * of the JSON, so a response can be saved as a translation file as it is.
 */
public final class TranslationDtos {

    private TranslationDtos() {
    }

    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record ActivityTranslationDto(String title, String description) {
    }

    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record PlaceTranslationDto(
            String name,
            String description,
            String funFact,
            Map<Integer, ActivityTranslationDto> activities,
            List<String> gallery) {
    }

    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record DestinationTranslationDto(
            String name,
            String tagline,
            String description,
            String bestTimeToVisit,
            Map<String, PlaceTranslationDto> places) {
    }
}
