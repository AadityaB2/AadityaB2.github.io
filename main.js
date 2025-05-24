// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle functionality
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check if user has a saved preference
    const savedTheme = localStorage.getItem('theme');
    
    // Apply the saved theme or use system preference
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    
    // Toggle theme when button is clicked
    themeToggleBtn.addEventListener('click', function() {
        // Toggle dark-theme class on body
        document.body.classList.toggle('dark-theme');
        
        // Save preference to localStorage
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Tab functionality for performance stats
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons and contents
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding content
            const tabId = this.getAttribute('data-tab');
            document.getElementById(`${tabId}-content`).classList.add('active');
        });
    });
    
    // Animation on scroll
    const animateOnScroll = function() {
        const cards = document.querySelectorAll('.highlight-card, .stats-card');
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        cards.forEach(card => {
            const cardPosition = card.getBoundingClientRect();
            // Check if card is in viewport
            if(cardPosition.top < window.innerHeight - 100) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
        
        timelineItems.forEach(item => {
            const itemPosition = item.getBoundingClientRect();
            // Check if timeline item is in viewport
            if(itemPosition.top < window.innerHeight - 50) {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }
        });
    };
    
    // Set initial styles for animation
    const initAnimations = function() {
        const cards = document.querySelectorAll('.highlight-card, .stats-card');
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        });
        
        timelineItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(20px)';
            item.style.transition = `opacity 0.4s ease ${index * 0.1}s, transform 0.4s ease ${index * 0.1}s`;
        });
    };
    
    // Initialize animations
    initAnimations();
    
    // Run animation on page load and scroll
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
    
    // Cricket ball hover effect
    const cricketBall = document.querySelector('.cricket-ball');
    if (cricketBall) {
        cricketBall.addEventListener('mouseover', function() {
            this.style.animationPlayState = 'paused';
        });
        
        cricketBall.addEventListener('mouseout', function() {
            this.style.animationPlayState = 'running';
        });
    }
    
    // Stats counters animation
    const animateCounters = function() {
        const statValues = document.querySelectorAll('.stat-value');
        
        statValues.forEach(value => {
            const targetValue = parseInt(value.textContent);
            const duration = 1500; // Animation duration in milliseconds
            const startTime = Date.now();
            
            const updateCounter = function() {
                const currentTime = Date.now();
                const progress = Math.min((currentTime - startTime) / duration, 1);
                
                // Use easeOutQuad easing function for smooth animation
                const easedProgress = 1 - (1 - progress) * (1 - progress);
                const currentValue = Math.floor(easedProgress * targetValue);
                
                value.textContent = currentValue;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    value.textContent = targetValue; // Ensure final value is exact
                }
            };
            
            // Store original value as attribute for later reference
            value.setAttribute('data-target', targetValue);
            value.textContent = '0';
            
            // Only start animation if element is in viewport
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(value);
        });
    };
    
    // Start counter animation
    animateCounters();
    
    // Smooth scrolling for internal links
    const smoothScroll = function() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    };
    
    // Initialize smooth scrolling
    smoothScroll();
});