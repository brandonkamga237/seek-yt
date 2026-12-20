
package com.brandonkamga.seek_yt.services.impl;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.brandonkamga.seek_yt.dto.channel.ChannelRequest;
import com.brandonkamga.seek_yt.dto.channel.ChannelResponse;
import com.brandonkamga.seek_yt.entity.Channel;
import com.brandonkamga.seek_yt.entity.Language;
import com.brandonkamga.seek_yt.exception.ResourceAlreadyExistsException;
import com.brandonkamga.seek_yt.exception.ResourceNotFoundException;
import com.brandonkamga.seek_yt.mapper.ChannelMapper;
import com.brandonkamga.seek_yt.repository.ChannelRepository;
import com.brandonkamga.seek_yt.repository.LanguageRepository;
import com.brandonkamga.seek_yt.services.ChannelService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChannelServiceImpl implements ChannelService {

    private final LanguageRepository languageRepository;
    private final ChannelRepository channelRepository;
    private final ChannelMapper channelMapper;

    @Override
    @Transactional
    public ChannelResponse create(ChannelRequest request) {

        if (channelRepository.existsByChannelUrl(request.channelUrl())) {
            throw new ResourceAlreadyExistsException(
                    "Channel already exists with url: " + request.channelUrl()
            );
        }

        Language language = languageRepository.findById(request.languageId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Language not found with id: " + request.languageId()
                        ));

        Channel channel = channelMapper.toEntity(request);
        channel.setLanguage(language);

        Channel savedChannel = channelRepository.save(channel);

        return channelMapper.toResponse(savedChannel);
    }

    @Override
    public ChannelResponse findById(UUID id) {

        Channel channel = channelRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Channel not found with id: " + id
                        ));

        return channelMapper.toResponse(channel);
    }

    @Override
    @Transactional
    public void delete(UUID id) {

        Channel channel = channelRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Channel not found with id: " + id
                        ));

        channelRepository.delete(channel);
    }

    @Override
    public List<ChannelResponse> findAll() {

        return channelRepository.findAll()
                .stream()
                .map(channelMapper::toResponse)
                .toList();
    }
}
