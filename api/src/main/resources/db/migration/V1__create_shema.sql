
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
    id_channel UUID NOT NULL,
    id_domain UUID NOT NULL,

    CONSTRAINT pk_channel_domain
        PRIMARY KEY (id_channel, id_domain),

    CONSTRAINT fk_channel_domain_channel
        FOREIGN KEY (id_channel)
        REFERENCES channel(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_channel_domain_domain
        FOREIGN KEY (id_domain)
        REFERENCES domain(id)
        ON DELETE CASCADE
);


-- =====================================================
-- 8. CHANNEL_TECHNOLOGY
-- =====================================================

CREATE TABLE channel_technology (
    id_channel UUID NOT NULL,
    id_technology UUID NOT NULL,

    CONSTRAINT pk_channel_technology
        PRIMARY KEY (id_channel, id_technology),

    CONSTRAINT fk_channel_technology_channel
        FOREIGN KEY (id_channel)
        REFERENCES channel(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_channel_technology_technology
        FOREIGN KEY (id_technology)
        REFERENCES technology(id)
        ON DELETE CASCADE
);


-- =====================================================
-- 9. CHANNEL_LEVEL
-- =====================================================

CREATE TABLE channel_level (
    id_channel UUID NOT NULL,
    id_level UUID NOT NULL,

    CONSTRAINT pk_channel_level
        PRIMARY KEY (id_channel, id_level),

    CONSTRAINT fk_channel_level_channel
        FOREIGN KEY (id_channel)
        REFERENCES channel(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_channel_level_level
        FOREIGN KEY (id_level)
        REFERENCES level(id)
        ON DELETE CASCADE
);


-- =====================================================
-- 10. CHANNEL_CONTENT_TYPE
-- =====================================================

CREATE TABLE channel_content_type (
    id_channel UUID NOT NULL,
    id_content_type UUID NOT NULL,

    CONSTRAINT pk_channel_content_type
        PRIMARY KEY (id_channel, id_content_type),

    CONSTRAINT fk_channel_content_type_channel
        FOREIGN KEY (id_channel)
        REFERENCES channel(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_channel_content_type_content_type
        FOREIGN KEY (id_content_type)
        REFERENCES content_type(id)
        ON DELETE CASCADE
);


-- =====================================================
-- 11. INDEXES
-- =====================================================

CREATE INDEX idx_channel_language
    ON channel(language_id);

CREATE INDEX idx_channel_domain_domain
    ON channel_domain(id_domain);

CREATE INDEX idx_channel_technology_technology
    ON channel_technology(id_technology);

CREATE INDEX idx_channel_level_level
    ON channel_level(id_level);

CREATE INDEX idx_channel_content_type_content_type
    ON channel_content_type(id_content_type);
