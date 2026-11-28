package dev.locus.api.web;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/issues")
@CrossOrigin(origins = "http://localhost:3000")
public class IssueController {

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of(
            "service", "locus-api",
            "status", "ONLINE"
        ));
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> listOrbitIssues() {
        return ResponseEntity.ok(List.of(
            Map.of(
                "issueKey", "LOC-41",
                "title", "Implement OAuth2 + Scoped MCP Token Filter",
                "status", "IN_PROGRESS",
                "priority", "CRITICAL"
            ),
            Map.of(
                "issueKey", "LOC-42",
                "title", "60fps Spatial Dependency Canvas Edge Router",
                "status", "TODO",
                "priority", "HIGH"
            )
        ));
    }
}
