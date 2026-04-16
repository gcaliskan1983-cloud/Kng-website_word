-- KNG Visual Merchandising - Automatic Content Import
-- Import this file via phpMyAdmin to create all pages, categories, and sample projects

-- Insert Homepage
INSERT INTO `wp_posts` (`post_author`, `post_date`, `post_date_gmt`, `post_content`, `post_title`, `post_excerpt`, `post_status`, `post_name`, `post_type`, `post_modified`, `post_modified_gmt`) 
VALUES (1, NOW(), NOW(), '', 'Ana Sayfa', '', 'publish', 'ana-sayfa', 'page', NOW(), NOW());

SET @homepage_id = LAST_INSERT_ID();

-- Set homepage template
INSERT INTO `wp_postmeta` (`post_id`, `meta_key`, `meta_value`) VALUES (@homepage_id, '_wp_page_template', 'page-home.php');

-- Insert Project Categories
INSERT INTO `wp_terms` (`name`, `slug`) VALUES 
('Perakende', 'perakende'),
('Otel', 'otel'),
('Ticari', 'ticari'),
('Moda', 'moda'),
('Spor', 'spor'),
('Yiyecek & İçecek', 'yiyecek-icecek');

INSERT INTO `wp_term_taxonomy` (`term_id`, `taxonomy`, `description`) VALUES 
((SELECT term_id FROM wp_terms WHERE slug = 'perakende'), 'project_category', 'Perakende mağaza mobilyaları ve tasarımları'),
((SELECT term_id FROM wp_terms WHERE slug = 'otel'), 'project_category', 'Otel iç mekan tasarımı ve mobilyaları'),
((SELECT term_id FROM wp_terms WHERE slug = 'ticari'), 'project_category', 'Ticari mekan çözümleri'),
((SELECT term_id FROM wp_terms WHERE slug = 'moda'), 'project_category', 'Moda mağazaları için özel tasarımlar'),
((SELECT term_id FROM wp_terms WHERE slug = 'spor'), 'project_category', 'Spor mağazaları ve showroom\'lar'),
((SELECT term_id FROM wp_terms WHERE slug = 'yiyecek-icecek'), 'project_category', 'Restoran ve kafe tasarımları');

-- Insert Sample Projects
INSERT INTO `wp_posts` (`post_author`, `post_date`, `post_date_gmt`, `post_content`, `post_title`, `post_status`, `post_name`, `post_type`, `post_modified`, `post_modified_gmt`) VALUES 
(1, NOW(), NOW(), 'Hugo Boss mağazası için özel tasarlanmış mobilya ve iç mekan çözümleri. Modern ve şık tasarım anlayışıyla markanın kimliğini yansıtan özel üretim ürünler.', 'Hugo Boss', 'publish', 'hugo-boss', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Dior boutique için lüks ve zarif mobilya tasarımları. Markanın prestijini yansıtan özel üretim vitrin ve dekorasyon elemanları.', 'Dior', 'publish', 'dior', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'GANT mağazaları için preppy ve klasik tarzda mobilya çözümleri. Markanın Amerikan kökenli kimliğini vurgulayan tasarımlar.', 'GANT', 'publish', 'gant', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'UGG mağazaları için rahat ve sıcak atmosfer yaratan mobilya tasarımları. Doğal malzemeler ve modern çizgiler.', 'UGG', 'publish', 'ugg', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Lindt çikolata mağazaları için lüks ve davetkar iç mekan çözümleri. Premium vitrin sistemleri ve özel üretim teşhir üniteleri.', 'Lindt', 'publish', 'lindt', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'VfB Stuttgart spor kulübü mağazası için dinamik ve modern mobilya tasarımları. Kulübün renklerini ve kimliğini yansıtan özel üretimler.', 'VfB Stuttgart', 'publish', 'vfb-stuttgart', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'The Mia otel projesi için şık ve konforlu mobilya çözümleri. Misafir memnuniyetini ön planda tutan tasarım anlayışı.', 'The Mia', 'publish', 'the-mia', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Bullseye Sports Cafe için sportif ve enerjik atmosfer yaratan mobilya tasarımları. Dayanıklı ve estetik çözümler.', 'Bullseye Sports Cafe', 'publish', 'bullseye-sports-cafe', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Yali ticari merkezi için çağdaş ve fonksiyonel iç mekan çözümleri. Geniş alanlara uygun modüler sistemler.', 'Yali', 'publish', 'yali', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Levazim AVM için lüks ve modern mobilya tasarımları. Prestijli markaların kimliğini yansıtan özel üretimler.', 'Levazim', 'publish', 'levazim', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Yoo rezidans projesi için özel tasarım mobilya ve dekorasyon çözümleri. Modern yaşam alanları için şık detaylar.', 'Yoo', 'publish', 'yoo', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Amazon ofis alanları için ergonomik ve modern mobilya çözümleri. Çalışan verimliliğini artıran tasarımlar.', 'Amazon', 'publish', 'amazon', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Relaxan otel zincirleri için konforlu ve estetik mobilya tasarımları. Misafir memnuniyetini maksimize eden çözümler.', 'Relaxan', 'publish', 'relaxan', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Motel One otel projesi için minimalist ve fonksiyonel mobilya tasarımları. Bütçe dostu lüks konsepti.', 'Motel One', 'publish', 'motel-one', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Sensai kozmetik mağazaları için zarif ve modern vitrin sistemleri. Premium markanın kimliğini yansıtan tasarımlar.', 'Sensai', 'publish', 'sensai', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Charlotte Tilbury kozmetik butikleri için lüks ve gösterişli iç mekan çözümleri. Instagram-worthy tasarım detayları.', 'Charlotte Tilbury', 'publish', 'charlotte-tilbury', 'project', NOW(), NOW()),
(1, NOW(), NOW(), 'Sephora mağazaları için modern ve fonksiyonel teşhir sistemleri. Geniş ürün gamına uygun modüler çözümler.', 'Sephora', 'publish', 'sephora', 'project', NOW(), NOW());

-- Add project metadata (location and year)
INSERT INTO `wp_postmeta` (`post_id`, `meta_key`, `meta_value`) 
SELECT ID, 'project_location', 'Istanbul' FROM wp_posts WHERE post_type = 'project';

INSERT INTO `wp_postmeta` (`post_id`, `meta_key`, `meta_value`) 
SELECT ID, 'project_year', '2024' FROM wp_posts WHERE post_type = 'project';

-- Assign categories to projects
-- Hugo Boss, Dior, GANT, UGG, Sensai, Charlotte Tilbury, Sephora -> Moda
INSERT INTO `wp_term_relationships` (`object_id`, `term_taxonomy_id`)
SELECT p.ID, (SELECT term_taxonomy_id FROM wp_term_taxonomy WHERE taxonomy = 'project_category' AND term_id = (SELECT term_id FROM wp_terms WHERE slug = 'moda'))
FROM wp_posts p WHERE p.post_name IN ('hugo-boss', 'dior', 'gant', 'ugg', 'sensai', 'charlotte-tilbury', 'sephora');

-- Lindt -> Perakende
INSERT INTO `wp_term_relationships` (`object_id`, `term_taxonomy_id`)
SELECT p.ID, (SELECT term_taxonomy_id FROM wp_term_taxonomy WHERE taxonomy = 'project_category' AND term_id = (SELECT term_id FROM wp_terms WHERE slug = 'perakende'))
FROM wp_posts p WHERE p.post_name = 'lindt';

-- VfB Stuttgart, Bullseye -> Spor
INSERT INTO `wp_term_relationships` (`object_id`, `term_taxonomy_id`)
SELECT p.ID, (SELECT term_taxonomy_id FROM wp_term_taxonomy WHERE taxonomy = 'project_category' AND term_id = (SELECT term_id FROM wp_terms WHERE slug = 'spor'))
FROM wp_posts p WHERE p.post_name IN ('vfb-stuttgart', 'bullseye-sports-cafe');

-- The Mia, Relaxan, Motel One -> Otel
INSERT INTO `wp_term_relationships` (`object_id`, `term_taxonomy_id`)
SELECT p.ID, (SELECT term_taxonomy_id FROM wp_term_taxonomy WHERE taxonomy = 'project_category' AND term_id = (SELECT term_id FROM wp_terms WHERE slug = 'otel'))
FROM wp_posts p WHERE p.post_name IN ('the-mia', 'relaxan', 'motel-one');

-- Yali, Levazim, Yoo, Amazon -> Ticari
INSERT INTO `wp_term_relationships` (`object_id`, `term_taxonomy_id`)
SELECT p.ID, (SELECT term_taxonomy_id FROM wp_term_taxonomy WHERE taxonomy = 'project_category' AND term_id = (SELECT term_id FROM wp_terms WHERE slug = 'ticari'))
FROM wp_posts p WHERE p.post_name IN ('yali', 'levazim', 'yoo', 'amazon');

-- Update term counts
UPDATE wp_term_taxonomy tt SET count = (SELECT COUNT(*) FROM wp_term_relationships WHERE term_taxonomy_id = tt.term_taxonomy_id);
