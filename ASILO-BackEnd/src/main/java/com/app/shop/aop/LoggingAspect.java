package com.app.shop.aop;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    private static final Logger log =
            LoggerFactory.getLogger(LoggingAspect.class);

    // 🔥 Apply to all service methods
    @Around("execution(* com.app.shop.service.*.*(..))")
    public Object logExecutionTime(ProceedingJoinPoint joinPoint) throws Throwable {

        String methodName = joinPoint.getSignature().toShortString();

        long start = System.currentTimeMillis();

        log.info("➡️ Method Started: {}", methodName);

        try {
            // 🔥 Execute actual method
            Object result = joinPoint.proceed();

            long end = System.currentTimeMillis();

            log.info("✅ Method Completed: {} | Time: {} ms",
                    methodName, (end - start));

            return result;

        } catch (Throwable ex) {

            long end = System.currentTimeMillis();

            log.error("❌ Method Failed: {} | Time: {} ms | Error: {}",
                    methodName, (end - start), ex.getMessage(), ex);

            throw ex; // IMPORTANT: rethrow exception
        }
    }
}