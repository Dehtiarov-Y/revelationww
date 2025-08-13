document.addEventListener('DOMContentLoaded', function() {
    document.body.style.visibility = 'hidden';
    // Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(function() {
            preloader.style.opacity = '0';
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 500);
        }, 1500); // Увеличенное время для лучшего восприятия логотипа
    }
    
    // Показываем основной контент после загрузки
    document.body.style.visibility = 'visible';
});

    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Dark mode toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check for saved theme preference or use the system preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
        
        if (theme === 'dark') {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
    
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
    
    // Close mobile menu when clicking on a link
    const mobileLinks = document.querySelectorAll('.mobile-nav .nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate the scroll position, accounting for fixed header height
                const headerHeight = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                menuToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });
    
    // Millésime card flip functionality
    const millesimeCards = document.querySelectorAll('.millesime-card');
    
    millesimeCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
            
            // Close other cards when opening this one
            if (this.classList.contains('flipped')) {
                millesimeCards.forEach(otherCard => {
                    if (otherCard !== this && otherCard.classList.contains('flipped')) {
                        otherCard.classList.remove('flipped');
                    }
                });
            }
        });
        
        // Prevent card flip when clicking on buttons inside
        const closeButtons = card.querySelectorAll('.btn-close-card');
        closeButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                card.classList.remove('flipped');
            });
        });
    });
    
    // Back to top button
    const backToTopButton = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('active');
        } else {
            backToTopButton.classList.remove('active');
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Cookie banner
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookiesBtn = document.getElementById('accept-cookies');
    const rejectCookiesBtn = document.getElementById('reject-cookies');
    const customizeCookiesBtn = document.getElementById('customize-cookies');
    const cookieModal = document.getElementById('cookie-modal');
    const savePreferencesBtn = document.getElementById('save-preferences');
    const modalClose = document.querySelector('.modal-close');
    const cookieSettingsLink = document.getElementById('cookie-settings');
    
    // Check if cookies were accepted
    if (!localStorage.getItem('cookiesAccepted')) {
        setTimeout(function() {
            cookieBanner.classList.add('active');
        }, 2000);
    }
    
    // Accept all cookies
    acceptCookiesBtn.addEventListener('click', function() {
        localStorage.setItem('cookiesAccepted', 'all');
        cookieBanner.classList.remove('active');
    });
    
    // Reject all non-essential cookies
    rejectCookiesBtn.addEventListener('click', function() {
        localStorage.setItem('cookiesAccepted', 'essential');
        cookieBanner.classList.remove('active');
    });
    
    // Open cookie preferences modal
    customizeCookiesBtn.addEventListener('click', function() {
        cookieModal.classList.add('active');
    });
    
    cookieSettingsLink.addEventListener('click', function(e) {
        e.preventDefault();
        cookieModal.classList.add('active');
    });
    
    // Close modal
    modalClose.addEventListener('click', function() {
        cookieModal.classList.remove('active');
    });
    
    // Save cookie preferences
    savePreferencesBtn.addEventListener('click', function() {
        const analyticsChecked = document.getElementById('analytics-cookies').checked;
        const marketingChecked = document.getElementById('marketing-cookies').checked;
        
        if (analyticsChecked || marketingChecked) {
            localStorage.setItem('cookiesAccepted', 'custom');
            localStorage.setItem('analyticsCookies', analyticsChecked);
            localStorage.setItem('marketingCookies', marketingChecked);
        } else {
            localStorage.setItem('cookiesAccepted', 'essential');
        }
        
        cookieModal.classList.remove('active');
        cookieBanner.classList.remove('active');
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === cookieModal) {
            cookieModal.classList.remove('active');
        }
    });
    
    // Form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !message) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Basic email validation
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert('Veuillez entrer une adresse email valide.');
                return;
            }
            
            // Show success message
            alert('Merci pour votre message ! Nous vous contacterons bientôt.');
            contactForm.reset();
            
            // In a real implementation, you would send the form data to a server
            // using fetch() or another method
        });
    }
    
    // Parallax effect for images
    const parallaxImages = document.querySelectorAll('.parallax-img');
    
    if (parallaxImages.length > 0) {
        const handleParallax = () => {
            const scrollPosition = window.pageYOffset;
            
            parallaxImages.forEach(image => {
                const depth = parseFloat(image.getAttribute('data-depth'));
                const movement = scrollPosition * depth;
                image.style.transform = `translateY(${movement}px)`;
            });
        };
        
        window.addEventListener('scroll', handleParallax);
        window.addEventListener('resize', handleParallax);
        handleParallax();
    }
    
    // Image hover zoom effect
    const zoomImages = document.querySelectorAll('.image-main img, .gallery-item img');
    
    zoomImages.forEach(image => {
        image.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        image.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Initialize animations when elements come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.timeline-item, .gallery-item, .contact-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();
});