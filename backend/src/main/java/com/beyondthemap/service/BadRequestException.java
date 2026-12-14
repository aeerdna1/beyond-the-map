package com.beyondthemap.service;

import java.util.List;

/** A request that cannot be applied (HTTP 400). The problems are listed in the error body. */
public class BadRequestException extends RuntimeException {

    private final List<String> problems;

    public BadRequestException(String message) {
        this(message, List.of(message));
    }

    public BadRequestException(String message, List<String> problems) {
        super(message);
        this.problems = List.copyOf(problems);
    }

    public List<String> getProblems() {
        return problems;
    }
}
