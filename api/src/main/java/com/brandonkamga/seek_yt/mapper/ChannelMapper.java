
package com.brandonkamga.seek_yt.mapper;

import com.brandonkamga.seek_yt.dto.channel.ChannelRequest;
import com.brandonkamga.seek_yt.dto.channel.ChannelResponse;
import com.brandonkamga.seek_yt.entity.Channel;
import org.springframework.stereotype.Component;

@Component
public class ChannelMapper {

    public Channel toEntity(ChannelRequest request) {

        return Channel.builder()
                .name(request.name())
                .channelUrl(request.channelUrl())
                .description(request.description())
                .active(true)
                .build();
    }

    public ChannelResponse toResponse(Channel channel) {

        return new ChannelResponse(
                channel.getId(),
                channel.getName(),
                channel.getChannelUrl(),
                channel.getDescription(),
                channel.isActive(),
                channel.getLanguage().getName()
        );
    }
}
