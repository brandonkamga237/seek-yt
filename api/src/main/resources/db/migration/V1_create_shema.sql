
-- =====================================================
-- 1. LANGUAGES
-- =====================================================

INSERT INTO language (name, code) VALUES
('French', 'fr'),
('English', 'en');


-- =====================================================
-- 2. DOMAINS
-- =====================================================

INSERT INTO domain (name, category) VALUES
('Backend Development', 'Software Engineering'),
('DevOps', 'Cloud Engineering'),
('Artificial Intelligence', 'AI');


-- =====================================================
-- 3. TECHNOLOGIES
-- =====================================================

INSERT INTO technology (name, description) VALUES
('Java', 'Programming language'),
('Spring Boot', 'Java backend framework'),
('Docker', 'Containerization platform'),
('Kubernetes', 'Container orchestration platform'),
('Python', 'Programming language');


-- =====================================================
-- 4. LEVELS
-- =====================================================

INSERT INTO level (name) VALUES
('Beginner'),
('Intermediate'),
('Advanced');


-- =====================================================
-- 5. CONTENT TYPES
-- =====================================================

INSERT INTO content_type (name) VALUES
('Tutorials'),
('Practical Projects'),
('Courses'),
('Technical Talks');


-- =====================================================
-- 6. CHANNELS
-- =====================================================

INSERT INTO channel (
    name, channel_url, description, active, language_id
)
VALUES
(
    'Java Brains',
    'https://www.youtube.com/@JavaBrainsChannel',
    'Java and backend development tutorials',
    TRUE,
    (SELECT id FROM language WHERE code = 'en')
),
(
    'Micode',
    'https://www.youtube.com/@Micode',
    'Technology and computer science content',
    TRUE,
    (SELECT id FROM language WHERE code = 'fr')
),
(
    'TechWorld with Nana',
    'https://www.youtube.com/@TechWorldwithNana',
    'DevOps and cloud engineering tutorials',
    TRUE,
    (SELECT id FROM language WHERE code = 'en')
);


-- =====================================================
-- 7. CHANNEL_DOMAIN
-- =====================================================

INSERT INTO channel_domain (id_channel, id_domain)
SELECT c.id, d.id
FROM channel c
CROSS JOIN domain d
WHERE
    (c.name = 'Java Brains' AND d.name = 'Backend Development')
    OR
    (c.name = 'Micode' AND d.name = 'Artificial Intelligence')
    OR
    (c.name = 'TechWorld with Nana' AND d.name = 'DevOps');


-- =====================================================
-- 8. CHANNEL_TECHNOLOGY
-- =====================================================

INSERT INTO channel_technology (id_channel, id_technology)
SELECT c.id, t.id
FROM channel c
CROSS JOIN technology t
WHERE
    (c.name = 'Java Brains' AND t.name IN ('Java', 'Spring Boot'))
    OR
    (c.name = 'Micode' AND t.name IN ('Python'))
    OR
    (c.name = 'TechWorld with Nana' AND t.name IN ('Docker', 'Kubernetes'));


-- =====================================================
-- 9. CHANNEL_LEVEL
-- =====================================================

INSERT INTO channel_level (id_channel, id_level)
SELECT c.id, l.id
FROM channel c
CROSS JOIN level l
WHERE
    (c.name = 'Java Brains' AND l.name IN ('Beginner', 'Intermediate'))
    OR
    (c.name = 'Micode' AND l.name IN ('Beginner', 'Intermediate'))
    OR
    (c.name = 'TechWorld with Nana' AND l.name IN ('Intermediate', 'Advanced'));


-- =====================================================
-- 10. CHANNEL_CONTENT_TYPE
-- =====================================================

INSERT INTO channel_content_type (id_channel, id_content_type)
SELECT c.id, ct.id
FROM channel c
CROSS JOIN content_type ct
WHERE
    (c.name = 'Java Brains' AND ct.name IN ('Tutorials', 'Courses'))
    OR
    (c.name = 'Micode' AND ct.name IN ('Technical Talks'))
    OR
    (c.name = 'TechWorld with Nana' AND ct.name IN ('Tutorials', 'Practical Projects'));
