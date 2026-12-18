
-- =====================================================
-- SEEK-YT : INITIAL DATA
-- =====================================================

-- 1. LANGUAGES
INSERT INTO language (name, code) VALUES
('French', 'fr'),
('English', 'en')
ON CONFLICT DO NOTHING;


-- 2. DOMAINS
INSERT INTO domain (name, description) VALUES
('Backend Development', 'Backend development and server-side engineering'),
('DevOps', 'Infrastructure automation, deployment and operations'),
('Artificial Intelligence', 'Artificial intelligence and machine learning')
ON CONFLICT DO NOTHING;


-- 3. TECHNOLOGIES
INSERT INTO technology (name, category) VALUES
('Java', 'Programming Language'),
('Spring Boot', 'Framework'),
('Docker', 'Containerization'),
('Kubernetes', 'Container Orchestration'),
('Python', 'Programming Language')
ON CONFLICT DO NOTHING;


-- 4. LEVELS
INSERT INTO level (name) VALUES
('Beginner'),
('Intermediate'),
('Advanced')
ON CONFLICT DO NOTHING;


-- 5. CONTENT TYPES
INSERT INTO content_type (name) VALUES
('Tutorials'),
('Practical Projects'),
('Courses'),
('Technical Talks')
ON CONFLICT DO NOTHING;


-- 6. CHANNELS
INSERT INTO channel (name, channel_url, description, active, language_id)
SELECT data.name, data.channel_url, data.description, true, lang.id
FROM (VALUES
    ('Java Brains', 'https://www.youtube.com/@Java.Brains',
     'Educational content about Java and backend development.', 'en'),
    ('Micode', 'https://www.youtube.com/@Micode',
     'French technology, computing and science content.', 'fr'),
    ('TechWorld with Nana', 'https://www.youtube.com/@TechWorldwithNana',
     'Educational content about DevOps, cloud and infrastructure.', 'en')
) AS data(name, channel_url, description, language_code)
JOIN language lang ON lang.code = data.language_code
WHERE NOT EXISTS (
    SELECT 1 FROM channel c WHERE c.channel_url = data.channel_url
);


-- 7. CHANNEL DOMAINS
INSERT INTO channel_domain (id_channel, id_domain)
SELECT c.id, d.id
FROM (VALUES
    ('Java Brains', 'Backend Development'),
    ('Micode', 'Artificial Intelligence'),
    ('TechWorld with Nana', 'DevOps')
) AS data(channel_name, domain_name)
JOIN channel c ON c.name = data.channel_name
JOIN domain d ON d.name = data.domain_name
ON CONFLICT DO NOTHING;


-- 8. CHANNEL TECHNOLOGIES
INSERT INTO channel_technology (id_channel, id_technology)
SELECT c.id, t.id
FROM (VALUES
    ('Java Brains', 'Java'),
    ('Java Brains', 'Spring Boot'),
    ('Micode', 'Python'),
    ('TechWorld with Nana', 'Docker'),
    ('TechWorld with Nana', 'Kubernetes')
) AS data(channel_name, technology_name)
JOIN channel c ON c.name = data.channel_name
JOIN technology t ON t.name = data.technology_name
ON CONFLICT DO NOTHING;


-- 9. CHANNEL LEVELS
INSERT INTO channel_level (id_channel, id_level)
SELECT c.id, l.id
FROM (VALUES
    ('Java Brains', 'Beginner'),
    ('Java Brains', 'Intermediate'),
    ('Micode', 'Beginner'),
    ('Micode', 'Intermediate'),
    ('TechWorld with Nana', 'Intermediate'),
    ('TechWorld with Nana', 'Advanced')
) AS data(channel_name, level_name)
JOIN channel c ON c.name = data.channel_name
JOIN level l ON l.name = data.level_name
ON CONFLICT DO NOTHING;


-- 10. CHANNEL CONTENT TYPES
INSERT INTO channel_content_type (id_channel, id_content_type)
SELECT c.id, ct.id
FROM (VALUES
    ('Java Brains', 'Tutorials'),
    ('Java Brains', 'Courses'),
    ('Micode', 'Technical Talks'),
    ('TechWorld with Nana', 'Tutorials'),
    ('TechWorld with Nana', 'Practical Projects')
) AS data(channel_name, content_type_name)
JOIN channel c ON c.name = data.channel_name
JOIN content_type ct ON ct.name = data.content_type_name
ON CONFLICT DO NOTHING;
