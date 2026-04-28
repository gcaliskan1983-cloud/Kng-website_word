<?php
/**
 * Auto Content Import Script
 * Run once: https://www.kng.com.tr/wp-content/themes/kng-visual/auto-import.php
 * Then DELETE this file!
 */

// Load WordPress
$wp_load_path = dirname(dirname(dirname(dirname(dirname(__FILE__))))) . '/wp-load.php';
if (file_exists($wp_load_path)) {
    require_once($wp_load_path);
} else {
    die('WordPress yüklenemedi. wp-load.php bulunamadı.');
}

// Security check
if (!current_user_can('administrator')) {
    die('Bu script sadece yöneticiler tarafından çalıştırılabilir.');
}

?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>KNG İçerik İçe Aktarıcı</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .box {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #00d4aa;
        }
        .success {
            color: #00d4aa;
            margin: 10px 0;
        }
        .error {
            color: #e74c3c;
            margin: 10px 0;
        }
        .btn {
            background: #00d4aa;
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 5px;
            display: inline-block;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <div class="box">
        <h1>🚀 KNG İçerik Otomatik Yükleyici</h1>
        <p>Ana sayfa, kategoriler ve projeler oluşturuluyor...</p>
        <hr>
        
        <?php
        $errors = array();
        $success = array();
        
        // 1. Create Homepage
        try {
            $homepage_check = get_page_by_path('ana-sayfa');
            if (!$homepage_check) {
                $homepage_id = wp_insert_post(array(
                    'post_title' => 'Ana Sayfa',
                    'post_status' => 'publish',
                    'post_type' => 'page',
                    'post_author' => 1,
                ));
                
                if ($homepage_id) {
                    update_post_meta($homepage_id, '_wp_page_template', 'page-home.php');
                    update_option('page_on_front', $homepage_id);
                    update_option('show_on_front', 'page');
                    $success[] = "✓ Ana Sayfa oluşturuldu (ID: $homepage_id)";
                } else {
                    $errors[] = "✗ Ana Sayfa oluşturulamadı";
                }
            } else {
                $success[] = "✓ Ana Sayfa zaten mevcut";
            }
        } catch (Exception $e) {
            $errors[] = "✗ Ana Sayfa hatası: " . $e->getMessage();
        }
        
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
            $existing_term = get_term_by('name', $name, 'project_category');
            if (!$existing_term) {
                $term = wp_insert_term($name, 'project_category', array('description' => $description));
                if (!is_wp_error($term)) {
                    $category_ids[$name] = $term['term_id'];
                    $success[] = "✓ Kategori oluşturuldu: $name";
                }
            } else {
                $category_ids[$name] = $existing_term->term_id;
                $success[] = "✓ Kategori zaten mevcut: $name";
            }
        }
        
        // 3. Create Projects
        $projects = array(
            array('title' => 'Hugo Boss', 'content' => 'Hugo Boss mağazası için özel tasarlanmış mobilya ve iç mekan çözümleri. Modern ve şık tasarım anlayışıyla markanın kimliğini yansıtan özel üretim ürünler.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2024'),
            array('title' => 'Dior', 'content' => 'Dior boutique için lüks ve zarif mobilya tasarımları. Markanın prestijini yansıtan özel üretim vitrin ve dekorasyon elemanları.', 'category' => 'Moda', 'location' => 'Istanbul', 'year' => '2024'),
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
        
        $created_projects = 0;
        foreach ($projects as $project) {
            $existing_project = get_page_by_title($project['title'], OBJECT, 'project');
            if (!$existing_project) {
                $post_id = wp_insert_post(array(
                    'post_title' => $project['title'],
                    'post_content' => $project['content'],
                    'post_status' => 'publish',
                    'post_type' => 'project',
                    'post_author' => 1,
                ));
                
                if ($post_id && !is_wp_error($post_id)) {
                    // Add category
                    if (isset($category_ids[$project['category']])) {
                        wp_set_post_terms($post_id, array($category_ids[$project['category']]), 'project_category');
                    }
                    
                    // Add metadata
                    update_post_meta($post_id, 'project_location', $project['location']);
                    update_post_meta($post_id, 'project_year', $project['year']);
                    
                    $created_projects++;
                    $success[] = "✓ Proje oluşturuldu: {$project['title']} ({$project['category']})";
                }
            }
        }
        
        // Display Results
        echo "<h2>Sonuçlar:</h2>";
        
        if (!empty($success)) {
            echo "<div class='success'>";
            foreach ($success as $msg) {
                echo "<p>$msg</p>";
            }
            echo "</div>";
        }
        
        if (!empty($errors)) {
            echo "<div class='error'>";
            foreach ($errors as $msg) {
                echo "<p>$msg</p>";
            }
            echo "</div>";
        }
        
        echo "<hr>";
        echo "<h2>✅ İçe Aktarma Tamamlandı!</h2>";
        echo "<p><strong>Oluşturulan:</strong></p>";
        echo "<ul>";
        echo "<li>1 Ana Sayfa</li>";
        echo "<li>" . count($categories) . " Kategori</li>";
        echo "<li>$created_projects Proje</li>";
        echo "</ul>";
        
        echo "<p><strong>Sonraki Adımlar:</strong></p>";
        echo "<ol>";
        echo "<li><strong>GÜVENLİK:</strong> Bu dosyayı (auto-import.php) tema klasöründen SİLİN!</li>";
        echo "<li>Ayarlar → Okuma'dan ana sayfanın ayarlandığını kontrol edin</li>";
        echo "<li>Görünüm → Menüler'den menü oluşturun</li>";
        echo "<li>Projelere resim yükleyin</li>";
        echo "</ol>";
        
        echo "<a href='" . home_url() . "' class='btn'>Siteyi Görüntüle →</a>";
        echo " <a href='" . admin_url() . "' class='btn' style='background: #3498db;'>Admin Paneli →</a>";
        ?>
    </div>
</body>
</html>
