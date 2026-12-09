package com.myblog.service;

public class AiException extends RuntimeException {
    private final int code;
    public AiException(int code, String message) {
        super(message);
        this.code = code;
    }
    public int getCode() { return code; }
}