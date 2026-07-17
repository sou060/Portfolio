package dev.sourav.portfolio_backend.controller;

import dev.sourav.portfolio_backend.model.GuestbookEntry;
import dev.sourav.portfolio_backend.repository.GuestbookRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/guestbook")
public class GuestbookController {

    private final GuestbookRepository repository;

    public GuestbookController(GuestbookRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<GuestbookEntry> getEntries() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping
    public ResponseEntity<GuestbookEntry> addEntry(@Valid @RequestBody GuestbookEntry entry) {
        GuestbookEntry savedEntry = repository.save(entry);
        return ResponseEntity.ok(savedEntry);
    }
}
