// Portfolio Interactive Script

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    var menuBtn = document.getElementById('menuBtn');
    var mobileMenu = document.getElementById('mobileMenu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Reveal animation on scroll
    var revealElements = document.querySelectorAll('.reveal');
    
    var revealOnScroll = function() {
        var windowHeight = window.innerHeight;
        var elementVisible = 150;
        
        revealElements.forEach(function(element) {
            var elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Skill bars animation
    var skillBars = document.querySelectorAll('.skill-bar');
    
    var animateSkillBars = function() {
        skillBars.forEach(function(bar) {
            var rect = bar.getBoundingClientRect();
            var windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight - 100) {
                var width = bar.getAttribute('data-width');
                if (width) {
                    bar.style.width = width;
                }
            }
        });
    };
    
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Trigger once on load

    // Navigation background on scroll
    var nav = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-lg');
        } else {
            nav.classList.remove('shadow-lg');
        }
    });

    // Contact form handling
    var contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show success message
            alert('Merci pour votre message ! Je vous répondrai bientôt.');
            contactForm.reset();
        });
    }

    // Typing effect for hero section
    var heroText = document.querySelector('#accueil h1 span:last-child');
    if (heroText) {
        var text = heroText.textContent || '';
        heroText.textContent = '';
        
        var i = 0;
        var typeWriter = function() {
            if (i < text.length) {
                heroText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }

    // Parallax effect for blobs
    var blobs = document.querySelectorAll('.blob');
    
    window.addEventListener('mousemove', function(e) {
        var mouseX = e.clientX / window.innerWidth;
        var mouseY = e.clientY / window.innerHeight;
        
        blobs.forEach(function(blob, index) {
            var speed = (index + 1) * 20;
            var x = (window.innerWidth / 2 - e.clientX) / speed;
            var y = (window.innerHeight / 2 - e.clientY) / speed;
            
            blob.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
        });
    });

    // Active navigation link based on scroll position
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    window.addEventListener('scroll', function() {
        var current = '';
        
        sections.forEach(function(section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id') || '';
            }
        });
        
        navLinks.forEach(function(link) {
            link.classList.remove('text-primary');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('text-primary');
            }
        });
    });

    // Counter animation for stats
    var counters = document.querySelectorAll('.text-3xl.font-bold.gradient-text');
    
    var animateCounters = function() {
        counters.forEach(function(counter) {
            var rect = counter.getBoundingClientRect();
            var windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight - 100 && !counter.classList.contains('counted')) {
                counter.classList.add('counted');
                
                var target = parseInt(counter.textContent || '0');
                var current = 0;
                var increment = target / 50;
                var timer = setInterval(function() {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target + '+';
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current) + '+';
                    }
                }, 30);
            }
        });
    };
    
    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Trigger once on load
});
