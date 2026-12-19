
package com.brandonkamga.seek_yt.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.*;

import java.io.Serializable;
import java.util.UUID;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class ChannelLevelId implements Serializable {

    @Column(name = "channel_id")
    private UUID channelId;

    @Column(name = "level_id")
    private UUID levelId;
}
