package com.brandonkamga.seek_yt.entity;

import java.io.Serializable;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class ChannelTechnologyId implements Serializable{

    @Column(name = "channel_id")
    private UUID channelId;

    @Column(name = "technology_id")
    private UUID technologyId;

}
