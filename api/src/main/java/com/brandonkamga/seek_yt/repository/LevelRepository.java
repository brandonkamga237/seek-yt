package com.brandonkamga.seek_yt.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.brandonkamga.seek_yt.entity.Level;

public interface LevelRepository extends JpaRepository<Level, UUID>{
    
}
