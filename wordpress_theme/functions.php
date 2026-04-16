<?php
/**
 * Theme Name: KNG Visual Merchandising
 * Description: Custom portfolio theme for K&G Visual Merchandising
 * Version: 1.0
 * Author: K&G Team
 */

// Enqueue styles and scripts
function kng_enqueue_assets() {
    // Enqueue CSS (you'll need to extract from React build)
    wp_enqueue_style('kng-main', get_template_directory_uri() . '/assets/css/main.css', array(), '1.0');
    
    // Enqueue JavaScript
    wp_enqueue_script('kng-main', get_template_directory_uri() . '/assets/js/main.js', array('jquery'), '1.0', true);
    
    // Pass AJAX URL to JavaScript
    wp_localize_script('kng-main', 'kngAjax', array(
        'ajaxurl' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('kng-nonce')
    ));
}
add_action('wp_enqueue_scripts', 'kng_enqueue_assets');

// Register navigation menu
function kng_register_menus() {
    register_nav_menus(array(
        'primary' => __('Primary Menu'),
    ));
}
add_action('init', 'kng_register_menus');

// Add theme support
function kng_theme_support() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
}
add_action('after_setup_theme', 'kng_theme_support');

// Register Custom Post Type for Projects
function kng_register_projects_post_type() {
    $labels = array(
        'name' => 'Projects',
        'singular_name' => 'Project',
        'add_new' => 'Add New Project',
        'add_new_item' => 'Add New Project',
        'edit_item' => 'Edit Project',
        'view_item' => 'View Project',
        'all_items' => 'All Projects',
    );
    
    $args = array(
        'labels' => $labels,
        'public' => true,
        'has_archive' => true,
        'rewrite' => array('slug' => 'projects'),
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
        'menu_icon' => 'dashicons-portfolio',
        'show_in_rest' => true,
    );
    
    register_post_type('project', $args);
}
add_action('init', 'kng_register_projects_post_type');

// Register Project Categories Taxonomy
function kng_register_project_taxonomy() {
    $labels = array(
        'name' => 'Project Categories',
        'singular_name' => 'Project Category',
    );
    
    $args = array(
        'labels' => $labels,
        'hierarchical' => true,
        'public' => true,
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'project-category'),
    );
    
    register_taxonomy('project_category', 'project', $args);
}
add_action('init', 'kng_register_project_taxonomy');

// AJAX handler for contact form
function kng_handle_contact_form() {
    check_ajax_referer('kng-nonce', 'nonce');
    
    global $wpdb;
    $table_name = $wpdb->prefix . 'contact_inquiries';
    
    $name = sanitize_text_field($_POST['name']);
    $email = sanitize_email($_POST['email']);
    $phone = sanitize_text_field($_POST['phone']);
    $company = sanitize_text_field($_POST['company']);
    $service = sanitize_text_field($_POST['service']);
    $message = sanitize_textarea_field($_POST['message']);
    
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
            'ip_address' => $_SERVER['REMOTE_ADDR'],
            'user_agent' => $_SERVER['HTTP_USER_AGENT'],
            'created_at' => current_time('mysql'),
        )
    );
    
    if ($result) {
        // Send email notification
        $to = get_option('admin_email');
        $subject = 'New Contact Form Submission from ' . $name;
        $body = "Name: $name\nEmail: $email\nPhone: $phone\nCompany: $company\nService: $service\n\nMessage:\n$message";
        wp_mail($to, $subject, $body);
        
        wp_send_json_success(array('message' => 'Thank you for contacting us!'));
    } else {
        wp_send_json_error(array('message' => 'Failed to save inquiry'));
    }
}
add_action('wp_ajax_kng_contact_form', 'kng_handle_contact_form');
add_action('wp_ajax_nopriv_kng_contact_form', 'kng_handle_contact_form');

// Create database table on theme activation
function kng_create_tables() {
    global $wpdb;
    $charset_collate = $wpdb->get_charset_collate();
    $table_name = $wpdb->prefix . 'contact_inquiries';
    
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
        UNIQUE KEY inquiry_id (inquiry_id)
    ) $charset_collate;";
    
    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);
}
add_action('after_switch_theme', 'kng_create_tables');
?>
