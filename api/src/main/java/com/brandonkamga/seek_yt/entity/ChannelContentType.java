
package com.brandonkamga.seek_yt.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "channel_content_type")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChannelContentType {

    @EmbeddedId
    private ChannelContentTypeId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("channelId")
    @JoinColumn(name = "channel_id")
    private Channel channel;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("contentTypeId")
    @JoinColumn(name = "content_type_id")
    private ContentType contentType;
}
