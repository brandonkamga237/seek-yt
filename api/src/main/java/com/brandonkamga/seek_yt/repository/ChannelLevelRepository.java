package com.brandonkamga.seek_yt.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.brandonkamga.seek_yt.entity.ChannelLevel;
import com.brandonkamga.seek_yt.entity.ChannelLevelId;

public interface ChannelLevelRepository extends JpaRepository<ChannelLevel, ChannelLevelId>{
    
}
