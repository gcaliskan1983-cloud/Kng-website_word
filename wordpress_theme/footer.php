<footer class="bg-gray-900 text-white py-12">
    <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-4 gap-8 mb-8">
            <!-- Company Info -->
            <div class="space-y-4">
                <img src="https://kng-visual.de/wp-content/uploads/2025/03/kng-logo-weiss.svg" 
                     alt="K&G Visual Merchandising" 
                     class="h-12 w-auto cursor-pointer">
                <p class="text-sm text-gray-400 leading-relaxed">
                    Creating exceptional retail experiences through innovative furniture solutions and design excellence.
                </p>
            </div>

            <!-- Quick Links -->
            <div>
                <h3 class="font-bold text-lg mb-4">Quick Links</h3>
                <ul class="space-y-2 text-sm">
                    <li><a href="<?php echo home_url('/#about'); ?>" class="text-gray-400 hover:text-[#00d4aa] transition-colors">About Us</a></li>
                    <li><a href="<?php echo home_url('/projects'); ?>" class="text-gray-400 hover:text-[#00d4aa] transition-colors">Projects</a></li>
                    <li><a href="<?php echo home_url('/#contact'); ?>" class="text-gray-400 hover:text-[#00d4aa] transition-colors">Contact</a></li>
                </ul>
            </div>

            <!-- Services -->
            <div>
                <h3 class="font-bold text-lg mb-4">Services</h3>
                <ul class="space-y-2 text-sm text-gray-400">
                    <li>Shop in Shop</li>
                    <li>Window Display</li>
                    <li>Pop Up Stores</li>
                    <li>Retail Construction</li>
                    <li>3D Rendering</li>
                    <li>Prototype Production</li>
                </ul>
            </div>

            <!-- Contact Info -->
            <div>
                <h3 class="font-bold text-lg mb-4">Contact</h3>
                <div class="space-y-3 text-sm text-gray-400">
                    <p><a href="mailto:info@kng.com.tr" class="hover:text-[#00d4aa] transition-colors">info@kng.com.tr</a></p>
                    <p><a href="tel:+902164945545" class="hover:text-[#00d4aa] transition-colors">(+90) 0 216 494 55 45</a></p>
                    <p class="leading-relaxed">
                        Merve Mah, Necip Fazil Cd. No:3/1<br>
                        Sancaktepe/Istanbul-Turkey
                    </p>
                </div>
            </div>
        </div>

        <div class="border-t border-gray-800 pt-8">
            <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-400">
                <p>© <?php echo date('Y'); ?> K&G Visual Merchandising. All rights reserved.</p>
                <div class="flex space-x-6">
                    <a href="<?php echo home_url('/privacy-policy'); ?>" class="hover:text-[#00d4aa] transition-colors">Privacy Policy</a>
                    <a href="<?php echo home_url('/imprint'); ?>" class="hover:text-[#00d4aa] transition-colors">Imprint</a>
                    <a href="<?php echo home_url('/disclaimer'); ?>" class="hover:text-[#00d4aa] transition-colors">Disclaimer</a>
                </div>
            </div>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
