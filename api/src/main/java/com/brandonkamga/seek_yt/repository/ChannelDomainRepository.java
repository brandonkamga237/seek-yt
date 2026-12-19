package com.brandonkamga.seek_yt.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.brandonkamga.seek_yt.entity.ChannelDomain;
import com.brandonkamga.seek_yt.entity.ChannelDomainId;

public interface ChannelDomainRepository extends JpaRepository<ChannelDomain, ChannelDomainId>{
    
}
