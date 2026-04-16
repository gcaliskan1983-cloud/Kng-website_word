<?php
/**
 * Template for displaying project archive
 */
get_header();
?>

<div class="pt-32 pb-20">
    <div class="container mx-auto px-6">
        <h1 class="text-4xl font-bold mb-8">Our Projects</h1>
        
        <!-- Search and Filter -->
        <div class="mb-8 flex flex-col md:flex-row gap-4">
            <input type="text" id="project-search" placeholder="Search projects..." 
                   class="flex-1 px-4 py-2 border rounded">
            
            <select id="category-filter" class="px-4 py-2 border rounded">
                <option value="">All Categories</option>
                <?php
                $categories = get_terms(array('taxonomy' => 'project_category'));
                foreach ($categories as $category) :
                ?>
                    <option value="<?php echo $category->slug; ?>"><?php echo $category->name; ?></option>
                <?php endforeach; ?>
            </select>
        </div>
        
        <!-- Projects Grid -->
        <div id="projects-grid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <?php
            $projects = new WP_Query(array(
                'post_type' => 'project',
                'posts_per_page' => -1,
            ));
            
            if ($projects->have_posts()) :
                while ($projects->have_posts()) : $projects->the_post();
            ?>
                <div class="project-card bg-white rounded-lg overflow-hidden shadow-lg" data-category="<?php echo get_the_terms(get_the_ID(), 'project_category')[0]->slug ?? ''; ?>">
                    <a href="<?php the_permalink(); ?>">
                        <?php if (has_post_thumbnail()) : ?>
                            <?php the_post_thumbnail('large', array('class' => 'w-full h-64 object-cover hover:scale-110 transition-transform duration-300')); ?>
                        <?php endif; ?>
                        <div class="p-6">
                            <h3 class="text-xl font-bold mb-2"><?php the_title(); ?></h3>
                            <p class="text-gray-600"><?php echo wp_trim_words(get_the_excerpt(), 15); ?></p>
                        </div>
                    </a>
                </div>
            <?php
                endwhile;
                wp_reset_postdata();
            endif;
            ?>
        </div>
    </div>
</div>

<script>
jQuery(document).ready(function($) {
    // Search functionality
    $('#project-search').on('keyup', function() {
        var searchTerm = $(this).val().toLowerCase();
        $('.project-card').each(function() {
            var text = $(this).text().toLowerCase();
            $(this).toggle(text.indexOf(searchTerm) > -1);
        });
    });
    
    // Category filter
    $('#category-filter').on('change', function() {
        var category = $(this).val();
        if (category === '') {
            $('.project-card').show();
        } else {
            $('.project-card').hide();
            $('.project-card[data-category="' + category + '"]').show();
        }
    });
});
</script>

<?php get_footer(); ?>
