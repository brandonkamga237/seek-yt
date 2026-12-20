package com.brandonkamga.seek_yt.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.brandonkamga.seek_yt.entity.ChannelTechnology;
import com.brandonkamga.seek_yt.entity.ChannelTechnologyId;

public interface ChannelTechnologyRepository extends JpaRepository<ChannelTechnology, ChannelTechnologyId>{
    
}
