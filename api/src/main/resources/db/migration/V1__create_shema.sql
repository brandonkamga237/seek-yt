
-- =====================================================
-- SEEK-YT
-- V1: DATABASE SCHEMA
-- =====================================================


-- =====================================================
-- 1. LANGUAGE
-- =====================================================

CREATE TABLE language (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(10) NOT NULL UNIQUE
);


-- =====================================================
-- 2. CHANNEL
-- =====================================================

CREATE TABLE channel (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    channel_url VARCHAR(500) NOT NULL UNIQUE,
    description TEXT,
    active BOOLEAN NOT NULL DEFAULT TRUE,

    language_id UUID NOT NULL,

    CONSTRAINT fk_channel_language
        FOREIGN KEY (language_id)
        REFERENCES language(id)
        ON DELETE RESTRICT
);


-- =====================================================
-- 3. DOMAIN
-- =====================================================

CREATE TABLE domain (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL UNIQUE,
    description TEXT
);


-- =====================================================
-- 4. TECHNOLOGY
-- =====================================================

CREATE TABLE technology (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL UNIQUE,
    category VARCHAR(100)
);


-- =====================================================
-- 5. LEVEL
-- =====================================================

CREATE TABLE level (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE
);


-- =====================================================
-- 6. CONTENT_TYPE
-- =====================================================

CREATE TABLE content_type (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE
);


-- =====================================================
-- 7. CHANNEL_DOMAIN
-- =====================================================

CREATE TABLE channel_domain (
    channel_id UUID NOT NULL,
    domain_id UUID NOT NULL,

    CONSTRAINT pk_channel_domain
        PRIMARY KEY (channel_id, domain_id),

    CONSTRAINT fk_channel_domain_channel
        FOREIGN KEY (channel_id)
        REFERENCES channel(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_channel_domain_domain
        FOREIGN KEY (domain_id)
        REFERENCES domain(id)
        ON DELETE CASCADE
);


-- =====================================================
-- 8. CHANNEL_TECHNOLOGY
-- =====================================================

CREATE TABLE channel_technology (
    channel_id UUID NOT NULL,
    technology_id UUID NOT NULL,

    CONSTRAINT pk_channel_technology
        PRIMARY KEY (channel_id, technology_id),

    CONSTRAINT fk_channel_technology_channel
        FOREIGN KEY (channel_id)
        REFERENCES channel(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_channel_technology_technology
        FOREIGN KEY (technology_id)
        REFERENCES technology(id)
        ON DELETE CASCADE
);


-- =====================================================
-- 9. CHANNEL_LEVEL
-- =====================================================

CREATE TABLE channel_level (
    channel_id UUID NOT NULL,
    level_id UUID NOT NULL,

    CONSTRAINT pk_channel_level
        PRIMARY KEY (channel_id, level_id),

    CONSTRAINT fk_channel_level_channel
        FOREIGN KEY (channel_id)
        REFERENCES channel(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_channel_level_level
        FOREIGN KEY (level_id)
        REFERENCES level(id)
        ON DELETE CASCADE
);


-- =====================================================
-- 10. CHANNEL_CONTENT_TYPE
-- =====================================================

CREATE TABLE channel_content_type (
    channel_id UUID NOT NULL,
    content_type_id UUID NOT NULL,

    CONSTRAINT pk_channel_content_type
        PRIMARY KEY (channel_id, content_type_id),

    CONSTRAINT fk_channel_content_type_channel
        FOREIGN KEY (channel_id)
        REFERENCES channel(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_channel_content_type_content_type
        FOREIGN KEY (content_type_id)
        REFERENCES content_type(id)
        ON DELETE CASCADE
);


-- =====================================================
-- 11. INDEXES
-- =====================================================

CREATE INDEX idx_channel_language
    ON channel(language_id);

CREATE INDEX idx_channel_domain_domain
    ON channel_domain(domain_id);

CREATE INDEX idx_channel_technology_technology
    ON channel_technology(technology_id);

CREATE INDEX idx_channel_level_level
    ON channel_level(level_id);

CREATE INDEX idx_channel_content_type_content_type
    ON channel_content_type(content_type_id);
