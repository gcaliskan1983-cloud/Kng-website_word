<?php
/**
 * Auto Content Importer for KNG Theme
 * 
 * Add this file to your theme root and access it once via browser:
 * https://www.kng.com.tr/wp-content/themes/kng-visual/auto-import.php
 * 
 * This will automatically create all pages, categories, and projects.
 * Delete this file after running once!
 */

// Load WordPress
require_once('../../../../../wp-load.php');

// Security check
if (!current_user_can('administrator')) {
    die('You must be an administrator to run this script.');
}

echo '<h1>KNG Content Auto-Importer</h1>';
echo '<p>Creating content...</p>';

// 1. Create Homepage
$homepage_id = wp_insert_post(array(
    'post_title' => 'Ana Sayfa',
    'post_status' => 'publish',
    'post_type' => 'page',
));
update_post_meta($homepage_id, '_wp_page_template', 'page-home.php');
update_option('page_on_front', $homepage_id);
update_option('show_on_front', 'page');
echo '<p>✓ Homepage created (ID: ' . $homepage_id . ')</p>';

// 2. Create Project Categories
$categories = array(
    'Perakende' => 'Perakende mağaza mobilyaları ve tasarımları',
    'Otel' => 'Otel iç mekan tasarımı ve mobilyaları',
    'Ticari' => 'Ticari mekan çözümleri',
    'Moda' => 'Moda mağazaları için özel tasarımlar',
    'Spor' => 'Spor mağazaları ve showroom\'lar',
    'Yiyecek & İçecek' => 'Restoran ve kafe tasarımları',
);

$category_ids = array();
foreach ($categories as $name => $description) {
    $term = wp_insert_term($name, 'project_category', array('description' => $description));
    if (!is_wp_error($term)) {
        $category_ids[$name] = $term['term_id'];
        echo '<p>✓ Category created: ' . $name . '</p>';
    }
}

// 3. Create Projects
$projects = array(
    array('title' => 'Hugo Boss', 'content' => 'Hugo Boss mağazası için özel tasarlanmış mobilya ve iç mekan çözümleri.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'Dior', 'content' => 'Dior boutique için lüks ve zarif mobilya tasarımları.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'GANT', 'content' => 'GANT mağazaları için preppy ve klasik tarzda mobilya çözümleri.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'UGG', 'content' => 'UGG mağazaları için rahat ve sıcak atmosfer yaratan mobilya tasarımları.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2023'),
    array('title' => 'Lindt', 'content' => 'Lindt çikolata mağazaları için lüks ve davetkar iç mekan çözümleri.', 'category' => 'Perakende', 'location' => 'Ankara', 'year' => '2024'),
    array('title' => 'VfB Stuttgart', 'content' => 'VfB Stuttgart spor kulübü mağazası için dinamik ve modern mobilya tasarımları.', 'category' => 'Spor', 'location' => 'Stuttgart', 'year' => '2023'),
    array('title' => 'The Mia', 'content' => 'The Mia otel projesi için şık ve konforlu mobilya çözümleri.', 'category' => 'Otel', 'location' => 'Bodrum', 'year' => '2024'),
    array('title' => 'Bullseye Sports Cafe', 'content' => 'Bullseye Sports Cafe için sportif ve enerjik atmosfer yaratan mobilya tasarımları.', 'category' => 'Spor', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'Yali', 'content' => 'Yali ticari merkezi için çağdaş ve fonksiyonel iç mekan çözümleri.', 'category' => 'Ticari', 'location' => 'Istanbul', 'year' => '2023'),
    array('title' => 'Levazim', 'content' => 'Levazim AVM için lüks ve modern mobilya tasarımları.', 'category' => 'Ticari', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'Yoo', 'content' => 'Yoo rezidans projesi için özel tasarım mobilya ve dekorasyon çözümleri.', 'category' => 'Ticari', 'location' => 'Istanbul', 'year' => '2023'),
    array('title' => 'Amazon', 'content' => 'Amazon ofis alanları için ergonomik ve modern mobilya çözümleri.', 'category' => 'Ticari', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'Relaxan', 'content' => 'Relaxan otel zincirleri için konforlu ve estetik mobilya tasarımları.', 'category' => 'Otel', 'location' => 'Antalya', 'year' => '2023'),
    array('title' => 'Motel One', 'content' => 'Motel One otel projesi için minimalist ve fonksiyonel mobilya tasarımları.', 'category' => 'Otel', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'Sensai', 'content' => 'Sensai kozmetik mağazaları için zarif ve modern vitrin sistemleri.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'Charlotte Tilbury', 'content' => 'Charlotte Tilbury kozmetik butikleri için lüks ve gösterişli iç mekan çözümleri.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2024'),
    array('title' => 'Sephora', 'content' => 'Sephora mağazaları için modern ve fonksiyonel teşhir sistemleri.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2024'),
);

foreach ($projects as $project) {
    $post_id = wp_insert_post(array(
        'post_title' => $project['title'],
        'post_content' => $project['content'],
        'post_status' => 'publish',
        'post_type' => 'project',
    ));
    
    if ($post_id) {
        // Add category
        if (isset($category_ids[$project['category']])) {
            wp_set_post_terms($post_id, array($category_ids[$project['category']]), 'project_category');
        }
        
        // Add metadata
        update_post_meta($post_id, 'project_location', $project['location']);
        update_post_meta($post_id, 'project_year', $project['year']);
        
        echo '<p>✓ Project created: ' . $project['title'] . ' (Category: ' . $project['category'] . ')</p>';
    }
}

echo '<h2>✅ Import Complete!</h2>';
echo '<p><strong>Created:</strong></p>';
echo '<ul>';
echo '<li>1 Homepage</li>';
echo '<li>6 Project Categories</li>';
echo '<li>17 Projects</li>';
echo '</ul>';
echo '<p><strong>Next steps:</strong></p>';
echo '<ol>';
echo '<li>Delete this file (auto-import.php) from your theme folder for security</li>';
echo '<li>Go to Settings → Reading and make sure homepage is set</li>';
echo '<li>Create your menu (Appearance → Menus)</li>';
echo '<li>Upload images to projects</li>';
echo '<li>Your website is ready!</li>';
echo '</ol>';
echo '<p><a href="' . home_url() . '">View your website →</a></p>';
?>
