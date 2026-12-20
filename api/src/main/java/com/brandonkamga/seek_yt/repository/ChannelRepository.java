package com.brandonkamga.seek_yt.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.brandonkamga.seek_yt.entity.Channel;

public interface ChannelRepository extends JpaRepository<Channel, UUID>{

    boolean existsByChannelUrl(String channelUrl);
}

