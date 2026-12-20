package com.brandonkamga.seek_yt.services;

import java.util.List;
import java.util.UUID;

import com.brandonkamga.seek_yt.dto.channel.ChannelRequest;
import com.brandonkamga.seek_yt.dto.channel.ChannelResponse;

public interface ChannelService {
    
    public ChannelResponse create(ChannelRequest request);
    public ChannelResponse findById(UUID id);
    public List<ChannelResponse> findAll();
    public void delete(UUID id);
}
