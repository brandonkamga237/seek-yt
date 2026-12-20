package com.brandonkamga.seek_yt.services;

import java.util.List;

import com.brandonkamga.seek_yt.entity.ContentType;
import com.brandonkamga.seek_yt.entity.Domain;
import com.brandonkamga.seek_yt.entity.Language;
import com.brandonkamga.seek_yt.entity.Level;
import com.brandonkamga.seek_yt.entity.Technology;

public interface CatalogService {
    
    List<Language> findAllLanguages();
    List<Domain> findAllDomains();
    List<ContentType> findAllContentTypes();
    List<Technology> findAllTechnologies();
    List<Level>findAllLevels();
    
}
