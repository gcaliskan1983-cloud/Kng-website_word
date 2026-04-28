<footer class="bg-gray-900 text-white py-12 mt-20">
    <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            
            <!-- Company Info -->
            <div class="space-y-4">
                <img src="https://kng-visual.de/wp-content/uploads/2025/03/kng-logo-weiss.svg" 
                     alt="<?php bloginfo('name'); ?>" 
                     class="h-12 w-auto">
                <p class="text-sm text-gray-400 leading-relaxed">
                    Perakende sektörü için yenilikçi mobilya çözümleri ve iç mekan tasarımı.
                </p>
            </div>

            <!-- Quick Links -->
            <div>
                <h3 class="font-bold text-lg mb-4">Hızlı Bağlantılar</h3>
                <ul class="space-y-2 text-sm">
                    <li><a href="<?php echo esc_url(home_url('/#about')); ?>" class="text-gray-400 hover:text-kng-teal transition-colors">Hakkımızda</a></li>
                    <li><a href="<?php echo esc_url(home_url('/projects')); ?>" class="text-gray-400 hover:text-kng-teal transition-colors">Projeler</a></li>
                    <li><a href="<?php echo esc_url(home_url('/#contact')); ?>" class="text-gray-400 hover:text-kng-teal transition-colors">İletişim</a></li>
                </ul>
            </div>

            <!-- Services -->
            <div>
                <h3 class="font-bold text-lg mb-4">Hizmetlerimiz</h3>
                <ul class="space-y-2 text-sm text-gray-400">
                    <li>Shop in Shop</li>
                    <li>Vitrin Tasarımı</li>
                    <li>Pop Up Mağazalar</li>
                    <li>Perakende İnşaat</li>
                    <li>3D Rendering</li>
                    <li>Prototip Üretimi</li>
                </ul>
            </div>

            <!-- Contact Info -->
            <div>
                <h3 class="font-bold text-lg mb-4">İletişim</h3>
                <div class="space-y-3 text-sm text-gray-400">
                    <p>
                        <a href="mailto:info@kng.com.tr" class="hover:text-kng-teal transition-colors">
                            info@kng.com.tr
                        </a>
                    </p>
                    <p>
                        <a href="tel:+902164945545" class="hover:text-kng-teal transition-colors">
                            (+90) 0 216 494 55 45
                        </a>
                    </p>
                    <p class="leading-relaxed">
                        Merve Mah, Necip Fazıl Cd. No:3/1<br>
                        Sancaktepe/Istanbul-Turkey
                    </p>
                </div>
            </div>
        </div>

        <!-- Footer Bottom -->
        <div class="border-t border-gray-800 pt-8">
            <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-400">
                <p>
                    &copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. Tüm hakları saklıdır.
                </p>
                <div class="flex space-x-6">
                    <a href="<?php echo esc_url(home_url('/privacy-policy')); ?>" class="hover:text-kng-teal transition-colors">
                        Gizlilik Politikası
                    </a>
                    <a href="<?php echo esc_url(home_url('/imprint')); ?>" class="hover:text-kng-teal transition-colors">
                        Künye
                    </a>
                    <a href="<?php echo esc_url(home_url('/disclaimer')); ?>" class="hover:text-kng-teal transition-colors">
                        Sorumluluk Reddi
                    </a>
                </div>
            </div>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>

<!-- Smooth Scroll Script -->
<script>
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
</script>

</body>
</html>
