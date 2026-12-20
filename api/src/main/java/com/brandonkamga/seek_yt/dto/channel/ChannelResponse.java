
package com.brandonkamga.seek_yt.dto.channel;

import java.util.UUID;

public record ChannelResponse(

        UUID id,
        String name,
        String channelUrl,
        String description,
        boolean active,
        String languageName

) {
}
