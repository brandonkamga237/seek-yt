package com.brandonkamga.seek_yt.services;

import java.util.UUID;

import com.brandonkamga.seek_yt.entity.Channel;

public interface ChannelService {
    
    public Channel create(Channel channel, UUID languageId);
    public Channel findById(UUID id);
    public void delete(UUID id);
}
