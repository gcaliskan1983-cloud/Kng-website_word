// Mobile Menu Toggle
jQuery(document).ready(function($) {
    // Mobile menu
    $('#mobile-menu-btn').on('click', function() {
        $('#mobile-menu').toggleClass('hidden');
    });
    
    // Smooth scroll
    $('a[href^="#"]').on('click', function(e) {
        var target = $(this).attr('href');
        if (target !== '#' && $(target).length) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $(target).offset().top - 80
            }, 800);
        }
    });
    
    // Contact form
    $('#contact-form').on('submit', function(e) {
        e.preventDefault();
        
        var $form = $(this);
        var $button = $form.find('button[type="submit"]');
        var $message = $('#form-message');
        
        $button.prop('disabled', true).text('Gönderiliyor...');
        
        $.ajax({
            url: kngAjax.ajaxurl,
            type: 'POST',
            data: $form.serialize() + '&action=kng_contact_form&nonce=' + kngAjax.nonce,
            success: function(response) {
                if (response.success) {
                    $message.removeClass('hidden text-red-600').addClass('text-green-600').text(response.data.message);
                    $form[0].reset();
                } else {
                    $message.removeClass('hidden text-green-600').addClass('text-red-600').text(response.data.message);
                }
            },
            error: function() {
                $message.removeClass('hidden text-green-600').addClass('text-red-600').text('Bir hata oluştu. Lütfen tekrar deneyin.');
            },
            complete: function() {
                $button.prop('disabled', false).text('Gönder');
                setTimeout(function() {
                    $message.fadeOut();
                }, 5000);
            }
        });
    });
});
