<?php
/**
 * Template for single project
 */
get_header();

while (have_posts()) : the_post();
    $gallery = get_post_meta(get_the_ID(), 'project_gallery', true);
?>

<div class="pt-32 pb-20">
    <div class="container mx-auto px-6">
        <!-- Back button -->
        <a href="<?php echo get_post_type_archive_link('project'); ?>" 
           class="inline-flex items-center mb-8 text-[#00d4aa] hover:underline">
            ← Back to Projects
        </a>
        
        <!-- Project Title -->
        <h1 class="text-4xl font-bold mb-8"><?php the_title(); ?></h1>
        
        <!-- Project Info -->
        <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div>
                <h3 class="font-bold mb-2">Category</h3>
                <p><?php echo get_the_terms(get_the_ID(), 'project_category')[0]->name ?? 'Uncategorized'; ?></p>
            </div>
            <div>
                <h3 class="font-bold mb-2">Location</h3>
                <p><?php echo get_post_meta(get_the_ID(), 'project_location', true) ?: 'N/A'; ?></p>
            </div>
            <div>
                <h3 class="font-bold mb-2">Year</h3>
                <p><?php echo get_post_meta(get_the_ID(), 'project_year', true) ?: 'N/A'; ?></p>
            </div>
        </div>
        
        <!-- Project Description -->
        <div class="prose max-w-none mb-12">
            <?php the_content(); ?>
        </div>
        
        <!-- Project Gallery -->
        <?php if ($gallery) : ?>
            <h2 class="text-2xl font-bold mb-6">Gallery</h2>
            <div class="grid md:grid-cols-3 gap-4">
                <?php
                $gallery_ids = explode(',', $gallery);
                foreach ($gallery_ids as $image_id) :
                    $image = wp_get_attachment_image_src($image_id, 'large');
                    if ($image) :
                ?>
                    <div class="relative h-64 rounded overflow-hidden cursor-pointer" onclick="openGallery(<?php echo $image_id; ?>)">
                        <img src="<?php echo $image[0]; ?>" 
                             alt="Gallery Image" 
                             class="w-full h-full object-cover hover:scale-110 transition-transform duration-300">
                    </div>
                <?php
                    endif;
                endforeach;
                ?>
            </div>
        <?php endif; ?>
    </div>
</div>

<?php endwhile; ?>

<?php get_footer(); ?>
