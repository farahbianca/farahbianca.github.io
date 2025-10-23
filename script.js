        const projects = [
            {
                title: "Dashboard SIAPA PEKA",
                description: "Dashboard berbasis Laravel & React untuk visualisasi data dispensasi kawin dengan chart interaktif dan real-time update.",
                image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1480&q=80",
                link: "https://github.com/username/dashboard-siapa-peka"
            },
            {
                title: "Aplikasi Kasir Modern",
                description: "Aplikasi web kasir sederhana menggunakan PHP, MySQL, dan Bootstrap dengan fitur cetak struk dan laporan penjualan.",
                image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=1480&q=80",
                link: "https://github.com/username/aplikasi-kasir"
            },
            {
                title: "E-Commerce Dashboard",
                description: "Dashboard admin e-commerce dengan fitur manajemen produk, pesanan, dan analitik menggunakan Vue.js dan Laravel.",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1480&q=80",
                link: "https://github.com/username/ecommerce-dashboard"
            }
        ];

        // Data Certificates
        const certificates = [
            { title: "UI/UX Design Certificate", image: "https://images.unsplash.com/photo-1469362102473-8622cfb973cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { title: "Web Development Certificate", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { title: "React Developer Certificate", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
            { title: "Laravel Certification", image: "https://images.unsplash.com/photo-1556756096-5326f4d1f367?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
        ];

        // Theme Toggle
        const themeToggle = document.getElementById('theme-toggle');
        const html = document.documentElement;
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        // Load theme preference
        const savedTheme = localStorage.getItem('theme') || 'dark';
        html.classList.toggle('dark', savedTheme === 'dark');
        themeToggle.querySelectorAll('span').forEach(span => {
            span.classList.toggle('hidden', span.classList.contains('hidden') ? false : true);
        });

        themeToggle.addEventListener('click', () => {
            const isDark = html.classList.contains('dark');
            const newTheme = isDark ? 'light' : 'dark';
            
            html.classList.toggle('dark');
            localStorage.setItem('theme', newTheme);
            
            themeToggle.querySelectorAll('span').forEach(span => {
                span.classList.toggle('hidden');
            });
        });

        // Mobile menu toggle
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Smooth scroll for nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
                mobileMenu.classList.add('hidden');
            });
        });

        // Generate Projects
        const projectsGrid = document.getElementById('projects-grid');
        projects.forEach((project, index) => {
            const projectCard = `
                <div class="group bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-white/20 dark:border-gray-700/20 animate-slide-up" style="animation-delay: ${index * 100}ms">
                    <div class="relative overflow-hidden h-48">
                        <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                    <div class="p-8">
                        <h3 class="text-xl font-bold mb-4 text-gray-900 dark:text-white line-clamp-1">${project.title}</h3>
                        <p class="text-gray-600 dark:text-gray-300 mb-6 line-clamp-2 leading-relaxed">${project.description}</p>
                        <a href="${project.link}" target="_blank" class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group/link">
                            <span>Lihat Project</span>
                            <svg class="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            `;
            projectsGrid.insertAdjacentHTML('beforeend', projectCard);
        });

        // Generate Certificates
        const certificatesGrid = document.getElementById('certificates-grid');
        certificates.forEach((cert, index) => {
            const certCard = `
                <div class="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-white/20 dark:border-gray-700/20 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm animate-slide-up" style="animation-delay: ${index * 150}ms">
                    <div class="relative h-64 overflow-hidden">
                        <img src="${cert.image}" alt="${cert.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                        <div class="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                            <h3 class="font-bold text-lg mb-2">${cert.title}</h3>
                        </div>
                    </div>
                </div>
            `;
            certificatesGrid.insertAdjacentHTML('beforeend', certCard);
        });

        // Contact Form
        const contactForm = document.getElementById('contact-form');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<svg class="w-5 h-5 animate-spin mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m0 0A7 7 0 0114 9.25a4.97 4.97 0 011.333-.05h.577"></path></svg>';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert(`Terima kasih ${name}! Pesan Anda telah terkirim. Saya akan balas dalam 24 jam.`);
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });

        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('nav');
            if (window.scrollY > 100) {
                navbar.classList.add('bg-white/95', 'dark:bg-gray-900/95', 'shadow-lg');
                navbar.classList.remove('bg-white/80', 'dark:bg-gray-900/80');
            } else {
                navbar.classList.remove('bg-white/95', 'dark:bg-gray-900/95', 'shadow-lg');
                navbar.classList.add('bg-white/80', 'dark:bg-gray-900/80');
            }
        });

        // Line clamp polyfill for older browsers
        if (!CSS.supports('line-clamp', '2')) {
            const lineClampElements = document.querySelectorAll('.line-clamp-1, .line-clamp-2');
            lineClampElements.forEach(el => {
                el.classList.add('truncate');
            });
        }