package dev.locus.api.web;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/webhooks")
public class WebhookController {

    @PostMapping("/github")
    public ResponseEntity<Map<String, String>> handleGitHubEvent(
            @RequestHeader(value = "X-GitHub-Event", defaultValue = "ping") String eventType,
            @RequestHeader(value = "X-GitHub-Delivery", defaultValue = "none") String deliveryId,
            @RequestBody Map<String, Object> payload) {
        return ResponseEntity.ok(Map.of(
            "receivedEvent", eventType,
            "deliveryId", deliveryId,
            "state", "QUEUED"
        ));
    }
}
