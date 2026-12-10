package com.myblog.controller;

import com.myblog.dto.Result;
import com.myblog.service.AiException;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import java.util.NoSuchElementException;

// 只处理AI控制器，沿用当前项目HTTP 200 + Result业务码的约定。
@Order(Ordered.HIGHEST_PRECEDENCE)
@RestControllerAdvice(assignableTypes = AiController.class)
public class AiExceptionAdvice {
    @ExceptionHandler(AiException.class)
    public Result<Void> ai(AiException e) {
        return Result.fail(e.getCode(), e.getMessage());
    }
    @ExceptionHandler(NoSuchElementException.class)
    public Result<Void> missing(NoSuchElementException e) {
        return Result.fail(404, "文章不存在，请检查articleId");
    }
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public Result<Void> badJson(HttpMessageNotReadableException e) {
        return Result.fail(400, "请求JSON格式错误，请检查articleId和style");
    }
    @ExceptionHandler(Exception.class)
    public Result<Void> unexpected(Exception e) {
        // 不把带有请求细节的异常原文发到浏览器。
        return Result.fail(500, "摘要服务内部异常，请先检查MySQL和后端运行状态");
    }
}