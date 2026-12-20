package com.brandonkamga.seek_yt.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.brandonkamga.seek_yt.entity.ContentType;
import com.brandonkamga.seek_yt.entity.Domain;
import com.brandonkamga.seek_yt.entity.Language;
import com.brandonkamga.seek_yt.entity.Technology;
import com.brandonkamga.seek_yt.services.CatalogService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("/api/v1/catalog")
@RequiredArgsConstructor
public class CatalogController {

    private final CatalogService catalogService;

    @GetMapping("languages")
    public ResponseEntity<List<Language>> getAllLanguages() {
        return ResponseEntity.ok(catalogService.findAllLanguages());
    }

    @GetMapping("domains")
    public ResponseEntity<List<Domain>> getAllDomainsEntity() {
        return ResponseEntity.ok(catalogService.findAllDomains());
    }

    @GetMapping("technologies")
    public ResponseEntity<List<Technology>> getAllTechnologies() {
        return ResponseEntity.ok(catalogService.findAllTechnologies());
    }

    @GetMapping("content-types")
    public ResponseEntity<List<ContentType>> getAllCOntentType() {
        return ResponseEntity.ok(catalogService.findAllContentTypes());
    }
    
}
