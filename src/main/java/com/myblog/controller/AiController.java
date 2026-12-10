package com.myblog.controller;

import com.myblog.dto.Result;
import com.myblog.service.AiException;
import com.myblog.service.AiService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/ai")
public class AiController {
    private final AiService aiService;
    public AiController(AiService aiService) { this.aiService = aiService; }

    // 使用String接收大ID；浏览器传来什么数字字符串，就完整保留什么。
    public record SummaryRequest(String articleId, String style) {}

    @PostMapping("/articles/summarize")
    public Result<Map<String, String>> summarize(@RequestBody SummaryRequest body) {
        if (body == null || body.articleId() == null
                || !body.articleId().matches("[1-9][0-9]*")) {
            throw new AiException(400, "articleId必须是正整数的字符串");
        }
        Long id;
        try {
            id = Long.valueOf(body.articleId());
        } catch (NumberFormatException e) {
            throw new AiException(400, "articleId超出Long范围");
        }
        String style = body.style() == null || body.style().isBlank()
                ? "plain" : body.style();
        return Result.ok(Map.of("summary", aiService.summarize(id, style)));
    }
}