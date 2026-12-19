
package com.brandonkamga.seek_yt.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "channel_level")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChannelLevel {

    @EmbeddedId
    private ChannelLevelId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("channelId")
    @JoinColumn(name = "channel_id")
    private Channel channel;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("levelId")
    @JoinColumn(name = "level_id")
    private Level level;
}
