package com.brandonkamga.seek_yt.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.brandonkamga.seek_yt.entity.Language;

public interface LanguageRepository extends JpaRepository<Language, UUID>{
    
}
