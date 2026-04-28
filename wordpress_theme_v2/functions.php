<?php
/**
 * KNG Visual Merchandising Theme Functions
 * Version: 2.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/* ============================================
   THEME SETUP
   ============================================ */

function kng_theme_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', array(
        'height' => 100,
        'width' => 300,
        'flex-height' => true,
        'flex-width' => true,
    ));
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'kng-visual'),
        'footer' => __('Footer Menu', 'kng-visual'),
    ));
    
    // Set content width
    if (!isset($content_width)) {
        $content_width = 1200;
    }
}
add_action('after_setup_theme', 'kng_theme_setup');

/* ============================================
   ENQUEUE SCRIPTS & STYLES
   ============================================ */

function kng_enqueue_assets() {
    // Tailwind CSS from CDN
    wp_enqueue_style('tailwind-css', 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css', array(), '2.2.19');
    
    // Theme stylesheet
    wp_enqueue_style('kng-style', get_stylesheet_uri(), array('tailwind-css'), '2.0.0');
    
    // jQuery (included with WordPress)
    wp_enqueue_script('jquery');
    
    // Theme JavaScript
    wp_enqueue_script('kng-main-js', get_template_directory_uri() . '/assets/js/main.js', array('jquery'), '2.0.0', true);
    
    // Localize script for AJAX
    wp_localize_script('kng-main-js', 'kngAjax', array(
        'ajaxurl' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('kng-nonce')
    ));
}
add_action('wp_enqueue_scripts', 'kng_enqueue_assets');

/* ============================================
   CUSTOM POST TYPE: PROJECTS
   ============================================ */

function kng_register_projects_post_type() {
    $labels = array(
        'name' => 'Projeler',
        'singular_name' => 'Proje',
        'add_new' => 'Yeni Proje Ekle',
        'add_new_item' => 'Yeni Proje Ekle',
        'edit_item' => 'Proje Düzenle',
        'new_item' => 'Yeni Proje',
        'view_item' => 'Projeyi Görüntüle',
        'search_items' => 'Proje Ara',
        'not_found' => 'Proje bulunamadı',
        'all_items' => 'Tüm Projeler',
    );
    
    $args = array(
        'labels' => $labels,
        'public' => true,
        'has_archive' => true,
        'rewrite' => array('slug' => 'projects'),
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'menu_icon' => 'dashicons-portfolio',
        'show_in_rest' => true,
        'menu_position' => 5,
    );
    
    register_post_type('project', $args);
}
add_action('init', 'kng_register_projects_post_type');

/* ============================================
   TAXONOMY: PROJECT CATEGORIES
   ============================================ */

function kng_register_project_taxonomy() {
    $labels = array(
        'name' => 'Proje Kategorileri',
        'singular_name' => 'Proje Kategorisi',
        'search_items' => 'Kategori Ara',
        'all_items' => 'Tüm Kategoriler',
        'edit_item' => 'Kategori Düzenle',
        'add_new_item' => 'Yeni Kategori Ekle',
    );
    
    $args = array(
        'labels' => $labels,
        'hierarchical' => true,
        'public' => true,
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'project-category'),
        'show_admin_column' => true,
    );
    
    register_taxonomy('project_category', 'project', $args);
}
add_action('init', 'kng_register_project_taxonomy');

/* ============================================
   AJAX: CONTACT FORM HANDLER
   ============================================ */

function kng_handle_contact_form() {
    check_ajax_referer('kng-nonce', 'nonce');
    
    global $wpdb;
    $table_name = $wpdb->prefix . 'contact_inquiries';
    
    $name = sanitize_text_field($_POST['name'] ?? '');
    $email = sanitize_email($_POST['email'] ?? '');
    $phone = sanitize_text_field($_POST['phone'] ?? '');
    $company = sanitize_text_field($_POST['company'] ?? '');
    $service = sanitize_text_field($_POST['service'] ?? '');
    $message = sanitize_textarea_field($_POST['message'] ?? '');
    
    // Validate
    if (empty($name) || empty($email) || empty($message)) {
        wp_send_json_error(array('message' => 'Lütfen tüm zorunlu alanları doldurun.'));
        return;
    }
    
    if (!is_email($email)) {
        wp_send_json_error(array('message' => 'Geçerli bir e-posta adresi girin.'));
        return;
    }
    
    // Insert into database
    $result = $wpdb->insert(
        $table_name,
        array(
            'inquiry_id' => wp_generate_uuid4(),
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'company' => $company,
            'service' => $service,
            'message' => $message,
            'status' => 'new',
            'ip_address' => $_SERVER['REMOTE_ADDR'] ?? '',
            'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? '',
            'created_at' => current_time('mysql'),
        ),
        array('%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s')
    );
    
    if ($result) {
        // Send email notification
        $to = get_option('admin_email');
        $subject = 'Yeni İletişim Formu: ' . $name;
        $body = "İsim: $name\nE-posta: $email\nTelefon: $phone\nŞirket: $company\nHizmet: $service\n\nMesaj:\n$message";
        wp_mail($to, $subject, $body);
        
        wp_send_json_success(array('message' => 'Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.'));
    } else {
        wp_send_json_error(array('message' => 'Bir hata oluştu. Lütfen tekrar deneyin.'));
    }
}
add_action('wp_ajax_kng_contact_form', 'kng_handle_contact_form');
add_action('wp_ajax_nopriv_kng_contact_form', 'kng_handle_contact_form');

/* ============================================
   CREATE DATABASE TABLE
   ============================================ */

function kng_create_contact_table() {
    global $wpdb;
    $table_name = $wpdb->prefix . 'contact_inquiries';
    $charset_collate = $wpdb->get_charset_collate();
    
    $sql = "CREATE TABLE IF NOT EXISTS $table_name (
        id mediumint(9) NOT NULL AUTO_INCREMENT,
        inquiry_id varchar(100) NOT NULL,
        name varchar(200) NOT NULL,
        email varchar(200) NOT NULL,
        phone varchar(50),
        company varchar(200),
        service varchar(200),
        message text NOT NULL,
        status varchar(50) DEFAULT 'new',
        ip_address varchar(100),
        user_agent text,
        created_at datetime DEFAULT CURRENT_TIMESTAMP,
        updated_at datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY inquiry_id (inquiry_id),
        KEY status (status),
        KEY created_at (created_at)
    ) $charset_collate;";
    
    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);
}
add_action('after_switch_theme', 'kng_create_contact_table');

/* ============================================
   ADMIN MENU: VIEW CONTACT SUBMISSIONS
   ============================================ */

function kng_add_admin_menu() {
    add_menu_page(
        'İletişim Formları',
        'İletişim Formları',
        'manage_options',
        'kng-contact-submissions',
        'kng_contact_submissions_page',
        'dashicons-email-alt',
        25
    );
}
add_action('admin_menu', 'kng_add_admin_menu');

function kng_contact_submissions_page() {
    global $wpdb;
    $table_name = $wpdb->prefix . 'contact_inquiries';
    
    // Handle status update
    if (isset($_GET['action']) && $_GET['action'] === 'mark_read' && isset($_GET['id'])) {
        $id = intval($_GET['id']);
        $wpdb->update($table_name, array('status' => 'read'), array('id' => $id));
    }
    
    $submissions = $wpdb->get_results("SELECT * FROM $table_name ORDER BY created_at DESC LIMIT 100");
    
    echo '<div class="wrap">';
    echo '<h1>İletişim Form Gönderileri</h1>';
    echo '<table class="wp-list-table widefat fixed striped">';
    echo '<thead><tr><th>Tarih</th><th>İsim</th><th>E-posta</th><th>Şirket</th><th>Mesaj</th><th>Durum</th><th>İşlem</th></tr></thead>';
    echo '<tbody>';
    
    foreach ($submissions as $sub) {
        $status_badge = $sub->status === 'new' ? '<span style="background: #00d4aa; color: white; padding: 2px 8px; border-radius: 3px;">Yeni</span>' : '<span style="background: #ccc; padding: 2px 8px; border-radius: 3px;">Okundu</span>';
        echo '<tr>';
        echo '<td>' . esc_html($sub->created_at) . '</td>';
        echo '<td>' . esc_html($sub->name) . '</td>';
        echo '<td>' . esc_html($sub->email) . '</td>';
        echo '<td>' . esc_html($sub->company) . '</td>';
        echo '<td>' . esc_html(wp_trim_words($sub->message, 10)) . '</td>';
        echo '<td>' . $status_badge . '</td>';
        echo '<td><a href="?page=kng-contact-submissions&action=mark_read&id=' . $sub->id . '">Okundu İşaretle</a></td>';
        echo '</tr>';
    }
    
    echo '</tbody></table>';
    echo '</div>';
}

/* ============================================
   CUSTOM IMAGE SIZES
   ============================================ */

add_image_size('project-thumbnail', 600, 400, true);
add_image_size('project-large', 1200, 800, true);

/* ============================================
   EXCERPT LENGTH
   ============================================ */

function kng_excerpt_length($length) {
    return 30;
}
add_filter('excerpt_length', 'kng_excerpt_length');

/* ============================================
   REMOVE EMOJI SCRIPTS (Performance)
   ============================================ */

remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
