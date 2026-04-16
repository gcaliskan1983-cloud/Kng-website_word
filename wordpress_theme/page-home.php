<?php
/**
 * Template Name: Homepage
 */
get_header();
?>

<!-- Hero Section -->
<section class="relative h-screen flex items-center justify-center bg-black text-white">
    <div class="absolute inset-0 overflow-hidden">
        <!-- YouTube Video -->
        <iframe 
            class="absolute top-1/2 left-1/2 w-full h-full min-w-[100vw] min-h-[100vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1&mute=1&loop=1&playlist=YOUR_VIDEO_ID&controls=0&showinfo=0&rel=0&modestbranding=1"
            frameborder="0"
            allow="autoplay; encrypted-media"
            allowfullscreen>
        </iframe>
        <div class="absolute inset-0 bg-black/40"></div>
    </div>
    
    <div class="relative z-10 text-center px-6">
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">WE SHAPE SPACES</h1>
        <p class="text-base md:text-lg mb-8 text-[#00d4aa]">RETAIL FURNITURE SOLUTIONS BY K&G</p>
    </div>
</section>

<!-- About Section -->
<section id="about" class="py-20 bg-white">
    <div class="container mx-auto px-6">
        <h2 class="text-4xl font-bold mb-8 text-center">About Us</h2>
        <div class="max-w-4xl mx-auto text-center">
            <p class="text-lg leading-relaxed mb-6">
                K&G develops innovative furniture solutions for the retail sector. From concept to realization, 
                we create individual solutions that make brands tangible.
            </p>
            <p class="text-lg leading-relaxed">
                Whether furniture for retail spaces, window displays, or shop-in-shop concepts – we create 
                individual solutions that make brands tangible. K&G develops and produces custom-made furniture 
                and objects for the retail sector, perfectly combining functionality and design.
            </p>
        </div>
    </div>
</section>

<!-- Category Showcase -->
<section class="py-20 bg-gray-50">
    <div class="container mx-auto px-6">
        <h2 class="text-4xl font-bold mb-12 text-center">Our Projects</h2>
        <p class="text-center text-gray-600 mb-12">
            Explore our diverse portfolio across various sectors, showcasing innovative furniture solutions and interior design excellence
        </p>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <?php
            $categories = get_terms(array(
                'taxonomy' => 'project_category',
                'hide_empty' => true,
            ));
            
            foreach ($categories as $category) :
                $projects = get_posts(array(
                    'post_type' => 'project',
                    'tax_query' => array(
                        array(
                            'taxonomy' => 'project_category',
                            'field' => 'term_id',
                            'terms' => $category->term_id,
                        ),
                    ),
                    'posts_per_page' => 4,
                ));
            ?>
                <div class="bg-white rounded-lg overflow-hidden shadow-lg">
                    <div class="p-6">
                        <h3 class="text-2xl font-bold mb-4"><?php echo esc_html($category->name); ?></h3>
                        <p class="text-gray-600 mb-6"><?php echo esc_html($category->description); ?></p>
                        
                        <div class="grid grid-cols-2 gap-4 mb-6">
                            <?php foreach ($projects as $project) : ?>
                                <div class="relative h-32 rounded overflow-hidden group">
                                    <?php if (has_post_thumbnail($project->ID)) : ?>
                                        <?php echo get_the_post_thumbnail($project->ID, 'medium', array('class' => 'w-full h-full object-cover group-hover:scale-110 transition-transform duration-300')); ?>
                                    <?php endif; ?>
                                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span class="text-white text-sm font-semibold"><?php echo esc_html($project->post_title); ?></span>
                                    </div>
                                </div>
                            <?php endforeach; ?>
                        </div>
                        
                        <a href="<?php echo get_term_link($category); ?>" 
                           class="inline-block px-6 py-2 bg-[#00d4aa] text-white rounded hover:bg-[#00b893] transition-colors">
                            View All
                        </a>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Contact Section -->
<section id="contact" class="py-20 bg-white">
    <div class="container mx-auto px-6">
        <h2 class="text-4xl font-bold mb-12 text-center">Get In Touch</h2>
        
        <div class="max-w-4xl mx-auto">
            <form id="contact-form" class="space-y-6">
                <div class="grid md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium mb-2">Name *</label>
                        <input type="text" name="name" required 
                               class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[#00d4aa]">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Email *</label>
                        <input type="email" name="email" required 
                               class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[#00d4aa]">
                    </div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium mb-2">Phone</label>
                        <input type="tel" name="phone" 
                               class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[#00d4aa]">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Company</label>
                        <input type="text" name="company" 
                               class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[#00d4aa]">
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium mb-2">Service</label>
                    <select name="service" class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[#00d4aa]">
                        <option value="">Select a service...</option>
                        <option value="Shop in Shop">Shop in Shop</option>
                        <option value="Window Display">Window Display</option>
                        <option value="Pop Up Stores">Pop Up Stores</option>
                        <option value="Retail Construction">Retail Construction</option>
                        <option value="3D Rendering">3D Rendering</option>
                        <option value="Prototype Production">Prototype Production</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium mb-2">Message *</label>
                    <textarea name="message" required rows="5" 
                              class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-[#00d4aa]"></textarea>
                </div>
                
                <button type="submit" 
                        class="w-full bg-[#00d4aa] text-white py-3 rounded font-semibold hover:bg-[#00b893] transition-colors">
                    Send Message
                </button>
            </form>
            
            <div id="form-message" class="mt-4 hidden"></div>
        </div>
    </div>
</section>

<script>
jQuery(document).ready(function($) {
    $('#contact-form').on('submit', function(e) {
        e.preventDefault();
        
        var formData = $(this).serialize();
        formData += '&action=kng_contact_form&nonce=' + kngAjax.nonce;
        
        $.ajax({
            url: kngAjax.ajaxurl,
            type: 'POST',
            data: formData,
            success: function(response) {
                if (response.success) {
                    $('#form-message').removeClass('hidden').addClass('text-green-600').text(response.data.message);
                    $('#contact-form')[0].reset();
                } else {
                    $('#form-message').removeClass('hidden').addClass('text-red-600').text(response.data.message);
                }
            }
        });
    });
});
</script>

<?php get_footer(); ?>
