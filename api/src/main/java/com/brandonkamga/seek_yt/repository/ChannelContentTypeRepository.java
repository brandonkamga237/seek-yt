package com.brandonkamga.seek_yt.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.brandonkamga.seek_yt.entity.ChannelContentType;
import com.brandonkamga.seek_yt.entity.ChannelContentTypeId;

public interface ChannelContentTypeRepository extends JpaRepository<ChannelContentType, ChannelContentTypeId> {
    
}
