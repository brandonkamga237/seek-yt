package com.brandonkamga.seek_yt.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.brandonkamga.seek_yt.entity.Domain;

public interface DomainRepository extends JpaRepository<Domain, UUID> {
    
}
