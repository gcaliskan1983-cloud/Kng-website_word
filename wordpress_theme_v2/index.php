<?php
/**
 * Main Template File (index.php)
 * Fallback template for all pages
 */
get_header();
?>

<main class="container mx-auto px-6 py-20">
    <?php
    if (have_posts()) :
        while (have_posts()) : the_post();
    ?>
        <article id="post-<?php the_ID(); ?>" <?php post_class('mb-12'); ?>>
            <header class="mb-6">
                <h1 class="text-4xl font-bold"><?php the_title(); ?></h1>
                <div class="text-gray-600 mt-2">
                    <?php echo get_the_date(); ?> | <?php the_author(); ?>
                </div>
            </header>
            
            <?php if (has_post_thumbnail()) : ?>
                <div class="mb-6">
                    <?php the_post_thumbnail('large', array('class' => 'w-full h-auto rounded-lg')); ?>
                </div>
            <?php endif; ?>
            
            <div class="prose max-w-none">
                <?php the_content(); ?>
            </div>
        </article>
    <?php
        endwhile;
    else :
    ?>
        <p class="text-center text-gray-600">İçerik bulunamadı.</p>
    <?php endif; ?>
</main>

<?php get_footer(); ?>
