package com.brandonkamga.seek_yt.services.impl;

import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.brandonkamga.seek_yt.entity.Channel;
import com.brandonkamga.seek_yt.entity.Language;
import com.brandonkamga.seek_yt.exception.ResourceNotFoundException;
import com.brandonkamga.seek_yt.repository.ChannelRepository;
import com.brandonkamga.seek_yt.repository.LanguageRepository;
import com.brandonkamga.seek_yt.services.ChannelService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChannelServiceImpl implements ChannelService{

    private final LanguageRepository languageRepository;
    private final ChannelRepository channelRepository;

    @Override
    public Channel create(Channel channel, UUID languageId) {
        Language language = languageRepository.findById(languageId)
                .orElseThrow( 
                    () -> new ResourceNotFoundException("Language not found with Id : " + languageId)
                );
        channel.setLanguage(language);
        return channelRepository.save(channel);
    }

    @Override
    public Channel findById(UUID id) {
        return channelRepository.findById(id)
                .orElseThrow (
                    () -> new ResourceNotFoundException("Channel not found with id : " + id)
                );
    }

    @Override
    public void delete(UUID id) {
        Channel channel = findById(id);
        channelRepository.delete(channel);
    }
    
}
