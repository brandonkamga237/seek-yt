package com.brandonkamga.seek_yt.services;

import java.util.List;

import com.brandonkamga.seek_yt.entity.ContentType;
import com.brandonkamga.seek_yt.entity.Domain;
import com.brandonkamga.seek_yt.entity.Language;
import com.brandonkamga.seek_yt.entity.Technology;

public interface CatalogService {
    
    List<Language> findAllLanguages();
    List<Domain> findAllDomains();
    List<ContentType> findAllcContentTypes();
    List<Technology> findAllTechnologies();
    
}
