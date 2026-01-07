// Test if script loads
console.log('Script loaded successfully');

// Navigation functionality
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded, setting up navigation');
    const navLinks = document.querySelectorAll('.nav-link');

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            console.log('Link clicked:', href);

            // Check if it's an internal link (starts with #)
            if (href.startsWith('#')) {
                e.preventDefault();
                console.log('Preventing default, scrolling to:', href);

                // Remove active class from all links
                navLinks.forEach(l => l.classList.remove('active'));

                // Add active class to clicked link
                this.classList.add('active');

                // Get target section
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                console.log('Target section found:', targetSection);

                if (targetSection) {
                    // Hide all sections first
                    document.querySelectorAll('.section').forEach(section => {
                        section.classList.remove('active');
                    });

                    // Show the target section
                    targetSection.classList.add('active');

                    // Smooth scroll to target section
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    console.log('Scrolled to section');
                } else {
                    console.log('Section not found:', targetId);
                }
            }
            // For external links (like waitinglist.html), let them work normally
        });
    });
});

// Carousel functionality (only if carousel exists)
document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.carousel-item');
    if (slides.length === 0) return;

    let currentSlide = 0;
    const totalSlides = slides.length;

    function initCarousel() {
        if (slides.length === 0) return;

        // Set initial slide
        updateCarousel();

        // Auto-advance carousel every 5 seconds
        setInterval(() => {
            changeSlide(1);
        }, 5000);
    }

    function changeSlide(direction) {
        currentSlide += direction;

        // Loop back to beginning/end
        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        } else if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }

        updateCarousel();
    }

    function updateCarousel() {
        slides.forEach((slide, index) => {
            slide.style.transform = `translateX(-${currentSlide * 100}%)`;
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll effect to navbar
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = '#ffffff';
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = '#ffffff';
            navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        }
    });

    // Interactive Email Swipe Functionality
    let currentEmailIndex = 0;
    const totalEmails = 3;
    let startX = 0;
    let startY = 0;
    let isDragging = false;

    function initEmailSwipe() {
        const emailContainer = document.getElementById('email-card-container');
        const currentEmailSpan = document.getElementById('current-email');
        const totalEmailsSpan = document.getElementById('total-emails');

        if (!emailContainer) return;

        // Update counter display
        if (currentEmailSpan) currentEmailSpan.textContent = currentEmailIndex + 1;
        if (totalEmailsSpan) totalEmailsSpan.textContent = totalEmails;

        // Touch events for mobile
        emailContainer.addEventListener('touchstart', handleTouchStart, { passive: false });
        emailContainer.addEventListener('touchmove', handleTouchMove, { passive: false });
        emailContainer.addEventListener('touchend', handleTouchEnd, { passive: false });

        // Mouse events for desktop
        emailContainer.addEventListener('mousedown', handleMouseDown);
        emailContainer.addEventListener('mousemove', handleMouseMove);
        emailContainer.addEventListener('mouseup', handleMouseUp);
        emailContainer.addEventListener('mouseleave', handleMouseUp);

        // Button navigation
        const nextBtn = document.querySelector('.next-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => nextEmail());
        }
    }

    function handleTouchStart(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true;
    }

    function handleTouchMove(e) {
        if (!isDragging) return;
        e.preventDefault();
    }

    function handleTouchEnd(e) {
        if (!isDragging) return;

        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const deltaX = endX - startX;
        const deltaY = endY - startY;

        // Only process horizontal swipes (ignore vertical scrolling)
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            if (deltaX > 0) {
                // Swipe right - go to previous email
                previousEmail();
            } else {
                // Swipe left - go to next email
                nextEmail();
            }
        }

        isDragging = false;
    }

    function handleMouseDown(e) {
        startX = e.clientX;
        startY = e.clientY;
        isDragging = true;
        e.preventDefault();
    }

    function handleMouseMove(e) {
        if (!isDragging) return;
        e.preventDefault();
    }

    function handleMouseUp(e) {
        if (!isDragging) return;

        const endX = e.clientX;
        const endY = e.clientY;
        const deltaX = endX - startX;
        const deltaY = endY - startY;

        // Only process horizontal swipes
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            if (deltaX > 0) {
                previousEmail();
            } else {
                nextEmail();
            }
        }

        isDragging = false;
    }

    function nextEmail() {
        if (currentEmailIndex < totalEmails - 1) {
            currentEmailIndex++;
            updateEmailDisplay();
        }
    }

    function previousEmail() {
        if (currentEmailIndex > 0) {
            currentEmailIndex--;
            updateEmailDisplay();
        }
    }

    function updateEmailDisplay() {
        const emailCards = document.querySelectorAll('.email-card');
        const currentEmailSpan = document.getElementById('current-email');

        // Remove active class from all cards
        emailCards.forEach(card => {
            card.classList.remove('active', 'swipe-left', 'swipe-right');
        });

        // Add active class to current card
        if (emailCards[currentEmailIndex]) {
            emailCards[currentEmailIndex].classList.add('active');
        }

        // Update counter
        if (currentEmailSpan) {
            currentEmailSpan.textContent = currentEmailIndex + 1;
        }
    }

    // Initialize email swipe when DOM is loaded
    document.addEventListener('DOMContentLoaded', function () {
        initEmailSwipe();
    });

    // Add intersection observer for section highlighting
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

                if (correspondingLink) {
                    // Remove active from all links
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                    });

                    // Add active to corresponding link
                    correspondingLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });

    // Mobile navigation enhancements
    function handleMobileNavigation() {
        const navMenu = document.querySelector('.nav-menu');
        const navActions = document.querySelector('.nav-actions');
        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
            // Add touch scrolling indicators
            navMenu.style.scrollBehavior = 'smooth';
            navActions.style.scrollBehavior = 'smooth';

            // Add momentum scrolling for iOS
            navMenu.style.webkitOverflowScrolling = 'touch';
            navActions.style.webkitOverflowScrolling = 'touch';
        }
    }

    // Handle window resize
    window.addEventListener('resize', handleMobileNavigation);

    // Initialize mobile navigation
    document.addEventListener('DOMContentLoaded', function () {
        handleMobileNavigation();
    });

    // Add loading animation
    window.addEventListener('load', function () {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.5s ease-in-out';
    });

    // Add hover effects for cards
    document.querySelectorAll('.business-card, .product-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects for buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Blog filter functionality
    document.addEventListener('DOMContentLoaded', function () {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const blogCards = document.querySelectorAll('.blog-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                const filter = this.getAttribute('data-filter');

                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked button
                this.classList.add('active');

                // Filter blog cards
                blogCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease-in-out';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    });

    // Form submission handling
    document.addEventListener('DOMContentLoaded', function () {
        const waitinglistForm = document.getElementById('waitinglistForm');
        const contactForm = document.getElementById('contactForm');

        if (waitinglistForm) {
            console.log('Waiting list form found, setting up event listener');
            waitinglistForm.addEventListener('submit', function (e) {
                console.log('Form submitted, preventing default');
                e.preventDefault();
                handleFormSubmission(this, 'Thank you for joining our waiting list! We\'ll be in touch soon.');
            });
        } else {
            console.log('Waiting list form not found!');
        }

        if (contactForm) {
            contactForm.addEventListener('submit', function (e) {
                e.preventDefault();
                handleFormSubmission(this, 'Thank you for your message! We\'ll get back to you soon.');
            });
        }
    });

    async function handleFormSubmission(form, successMessage) {
        console.log('handleFormSubmission called');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        console.log('Form data:', data);

        const submitButton = form.querySelector('button[type="submit"]');
        const btnText = submitButton.querySelector('.btn-text');
        const btnLoading = submitButton.querySelector('.btn-loading');
        const originalText = btnText.textContent;

        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        submitButton.disabled = true;

        try {
            // Validate form data
            if (!data.name || !data.email || !data.phone || !data.kiteid) {
                throw new Error('Please fill in all required fields');
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                throw new Error('Please enter a valid email address');
            }

            // Validate phone format (basic validation)
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
                throw new Error('Please enter a valid phone number');
            }

            // Validate KiteID format
            const kiteidRegex = /^[a-zA-Z0-9_-]+$/;
            if (!kiteidRegex.test(data.kiteid)) {
                throw new Error('KiteID can only contain letters, numbers, hyphens, and underscores');
            }
            if (data.kiteid.length < 3 || data.kiteid.length > 50) {
                throw new Error('KiteID must be between 3 and 50 characters');
            }

            // Check if Supabase client is available
            if (typeof window.supabaseClient === 'undefined') {
                throw new Error('Database connection not available. Please try again later.');
            }

            // Prepare data for Supabase
            const waitingListData = {
                name: data.name.trim(),
                email: data.email.trim().toLowerCase(),
                phone: data.phone.trim(),
                kiteid: data.kiteid.trim(),
                created_at: new Date().toISOString(),
                status: 'pending'
            };

            // Insert data into Supabase
            const { data: result, error } = await window.supabaseClient
                .from('waiting_list')
                .insert([waitingListData])
                .select();

            if (error) {
                console.error('Supabase error:', error);

                // Handle specific error cases
                if (error.code === '23505') {
                    throw new Error('This email or KiteID is already registered. Please use different details.');
                } else if (error.code === '23503') {
                    throw new Error('Invalid data format. Please check your information.');
                } else {
                    throw new Error('Failed to save your information. Please try again.');
                }
            }

            // Show success message
            showNotification(successMessage, 'success');

            // Reset form
            form.reset();
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitButton.disabled = false;

        } catch (error) {
            console.error('Form submission error:', error);

            // Show error message
            showNotification(error.message || 'An error occurred. Please try again.', 'error');

            // Reset button state
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitButton.disabled = false;
        }
    }

    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        // Style the notification
        const backgroundColor = type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6';
        notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${backgroundColor};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
        word-wrap: break-word;
    `;

        document.body.appendChild(notification);

        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }

    // Add CSS for animations and notifications
    const style = document.createElement('style');
    style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
    document.head.appendChild(style);
});

// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.querySelector('.hamburger');
  const menu = document.querySelector('.nav-menu');
  const actions = document.querySelector('.nav-actions');

  // Hamburger toggle
  if (btn && menu) {
    btn.addEventListener('click', function (e) {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('open');
      if (actions) actions.classList.toggle('open');
    });

    // close menu when resizing to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) {
        menu.classList.remove('open');
        if (actions) actions.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    // close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (window.innerWidth <= 768 && menu.classList.contains('open')) {
        const isInside = e.target.closest('.nav-container');
        if (!isInside) {
          menu.classList.remove('open');
          if (actions) actions.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  // Set active nav link based on current page filename
  const links = document.querySelectorAll('.nav-menu .nav-link');
  if (links.length) {
    const currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    links.forEach(link => {
      const href = (link.getAttribute('href') || '').split('/').pop().toLowerCase();
      if (href && href === currentFile) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
});
