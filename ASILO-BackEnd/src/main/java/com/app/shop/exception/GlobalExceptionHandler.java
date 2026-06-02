package com.app.shop.exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import com.app.shop.dto.ApiResponse;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log =
            LoggerFactory.getLogger(GlobalExceptionHandler.class);

    // ✅ VALIDATION ERROR
    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ApiResponse<Object> handleValidationException(MethodArgumentNotValidException ex) {

        String errorMessage = ex.getBindingResult()
                .getFieldErrors()
                .get(0)
                .getDefaultMessage();

        log.error("Validation Error: {}", errorMessage);

        return new ApiResponse<>(
                "error",
                errorMessage,
                null
        );
    }

    // ✅ RUNTIME ERROR
    @ExceptionHandler(RuntimeException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ApiResponse<Object> handleRuntimeException(RuntimeException ex) {

        log.error("Runtime Exception: {}", ex.getMessage(), ex);

        return new ApiResponse<>(
                "error",
                ex.getMessage(),
                null
        );
    }

    // ✅ GENERIC ERROR (VERY IMPORTANT)
    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public ApiResponse<Object> handleException(Exception ex) {

        log.error("Unexpected Exception occurred: {}", ex.getMessage(), ex);

        return new ApiResponse<>(
                "error",
                "Something went wrong",
                null
        );
    }
}