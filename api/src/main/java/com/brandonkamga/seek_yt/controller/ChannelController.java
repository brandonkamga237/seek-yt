
package com.brandonkamga.seek_yt.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.brandonkamga.seek_yt.dto.channel.ChannelRequest;
import com.brandonkamga.seek_yt.dto.channel.ChannelResponse;
import com.brandonkamga.seek_yt.services.ChannelService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/channels")
@RequiredArgsConstructor
public class ChannelController {

    private final ChannelService channelService;

    @PostMapping
    public ResponseEntity<ChannelResponse> create(
        @Valid @RequestBody ChannelRequest request
    ) {
        ChannelResponse response = channelService.create(request);

        return ResponseEntity.status(201).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ChannelResponse> findById(
        @PathVariable UUID id
    ) {
        return ResponseEntity.ok(channelService.findById(id));
    }

    @GetMapping
    public ResponseEntity<List<ChannelResponse>> findAll() {
        return ResponseEntity.ok(channelService.findAll());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
        @PathVariable UUID id
    ) {
        channelService.delete(id);

        return ResponseEntity.noContent().build();
    }
}
