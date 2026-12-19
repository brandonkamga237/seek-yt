package com.brandonkamga.seek_yt.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.brandonkamga.seek_yt.entity.ContentType;
import com.brandonkamga.seek_yt.entity.Domain;
import com.brandonkamga.seek_yt.entity.Language;
import com.brandonkamga.seek_yt.entity.Technology;
import com.brandonkamga.seek_yt.repository.ContentTypeRepository;
import com.brandonkamga.seek_yt.repository.DomainRepository;
import com.brandonkamga.seek_yt.repository.LanguageRepository;
import com.brandonkamga.seek_yt.repository.TechnologyRepository;
import com.brandonkamga.seek_yt.services.CatalogService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CatalogSericeImpl implements CatalogService{

    private final LanguageRepository languageRepository;
    private final DomainRepository domainRepository;
    private final TechnologyRepository technologyRepository;
    private final ContentTypeRepository contentTypeRepository;

    @Override
    public List<Language> findAllLanguages() {
        return languageRepository.findAll();
    }

    @Override
    public List<Domain> findAllDomains() {
        return domainRepository.findAll();
    }

    @Override
    public List<ContentType> findAllcContentTypes() {
        return  contentTypeRepository.findAll();
    }

    @Override
    public List<Technology> findAllTechnologies() {
        return technologyRepository.findAll();
    }
    
}
