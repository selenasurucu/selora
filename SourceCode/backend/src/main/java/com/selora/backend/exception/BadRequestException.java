package com.selora.backend.exception;

//thrown when the request breaks a business rule, like not enough stock
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}