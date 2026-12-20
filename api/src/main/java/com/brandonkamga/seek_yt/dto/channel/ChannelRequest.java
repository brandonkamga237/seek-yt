
package com.brandonkamga.seek_yt.dto.channel;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record ChannelRequest(

        @NotBlank(message = "Channel name is required")
        @Size(max = 255, message = "Channel name must not exceed 255 characters")
        String name,

        @NotBlank(message = "Channel URL is required")
        @Size(max = 500, message = "Channel URL must not exceed 500 characters")
        String channelUrl,

        String description,

        @NotNull(message = "Language ID is required")
        UUID languageId

) {
}
