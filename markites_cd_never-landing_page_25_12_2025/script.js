// PostHog Analytics
!function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init Xr es pi Zr rs Kr Qr capture Ni calculateEventProperties os register register_once register_for_session unregister unregister_for_session ds getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty us ns createPersonProfile hs Vr vs opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing ss debug O ls getPageViewId captureTraceFeedback captureTraceMetric qr".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
posthog.init('phc_JNIwmej7SrMTY83yqgBoivOeHhV51YLqAmeauMa75N', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2025-11-30',
    person_profiles: 'identified_only', // or 'always' to create profiles for anonymous users as well
    capture_pageview: false 
});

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
            if (!data.name || !data.email || !data.country || !data.kiteid) {
                throw new Error('Please fill in all required fields');
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                throw new Error('Please enter a valid email address');
            }

            // Validate country (must be from the countries list)
            const validCountries = [
                'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria',
                'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan',
                'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia',
                'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica',
                'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt',
                'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon',
                'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana',
                'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel',
                'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kosovo', 'Kuwait', 'Kyrgyzstan',
                'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar',
                'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia',
                'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal',
                'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan',
                'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar',
                'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia',
                'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa',
                'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan',
                'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan',
                'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City',
                'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
            ];
            if (!validCountries.includes(data.country.trim())) {
                throw new Error('Please select a valid country from the list');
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
            // Convert KiteID to lowercase for case-insensitive uniqueness
            const waitingListData = {
                name: data.name.trim(),
                email: data.email.trim().toLowerCase(),
                country: data.country.trim(),
                kiteid: data.kiteid.trim().toLowerCase(),  // Store in lowercase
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

                // Handle specific error cases with better messages
                if (error.code === '23505') {
                    // Unique constraint violation - check which field is duplicate
                    const errorMessage = error.message || '';
                    if (errorMessage.toLowerCase().includes('kiteid') || error.details?.includes('kiteid')) {
                        throw new Error('This KiteID is already taken. Please choose a different one.');
                    } else if (errorMessage.toLowerCase().includes('email') || error.details?.includes('email')) {
                        throw new Error('This email is already registered. Please use a different email address.');
                    } else {
                        throw new Error('This email or KiteID is already registered. Please use different details.');
                    }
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

// ===== CAROUSEL FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function () {
    // Default carousel data (used when no category-specific slides)
    const defaultSlides = [
        {
            title: 'Share your best collections!',
            image: 'assets/kiteone.jpeg',
            text: 'product updates'
        },
        {
            title: 'Help customers discover!',
            image: 'assets/kitetwo.jpeg',
            text: 'Do not limit your creativity'
        },
        {
            title: 'New Product',
            image: 'assets/kitethree.jpeg',
            text: ''
        },
        {
            title: 'Keep your customers posted!',
            image: 'assets/kite4.jpeg',
            text: ''
        }
    ];

    // Per-category slide overrides
    const categorySlidesMap = {
        'kites': [
            // Shop/Boutique slides
            { title: 'Share your best collections!', image: 'assets/kiteone.jpeg', text: 'Product Updates' },
            { title: 'Let customers explore!', image: 'assets/kitchen2.jpeg', text: 'New Updates' },

            { title: 'New Product Launch', image: 'assets/kitethree.jpeg', text: 'Customer Updates' },
            { title: 'Help customers discover!', image: 'assets/kitetwo.jpeg', text: 'New Products' },
            { title: 'Keep your customers posted!', image: 'assets/kite4.jpeg', text: 'Product Updates' },
            // Restaurant/Food slides
            
            { title: 'Greet your customer!', image: 'assets/kitefour.jpeg', text: 'Welcome' },
            // Entertainment/Dance slides
            { title: 'Never miss out on a class', image: 'assets/dance1.jpeg', text: 'Customer Reminder' },
            { title: 'Treat your loyal customers', image: 'assets/dance2.jpeg', text: 'Offers for Customers' },
            // Cafe/Retreat slides
            { title: 'Updates for the community', image: 'assets/retreat2.jpeg', text: 'Community Updates' },
            { title: 'Sharing is Caring', image: 'assets/retreat3.jpeg', text: 'Announcements' }
            // Tech slides
            
        ],
        'food-brand': [
            { title: 'Let customers explore!', image: 'assets/kitchen2.jpeg', text: 'New Updates' },
            { title: 'Greet your customer!', image: 'assets/kitefour.jpeg', text: 'Welcome' }
        ],
        // Cafe/Retreat category uses retreat images
        'cafe': [
            { title: 'Retreat', image: 'assets/retreat1.jpeg', text: '' },
            { title: 'Retreat Highlights', image: 'assets/retreat2.jpeg', text: '' },
            { title: 'Retreat Gallery', image: 'assets/retreat3.jpeg', text: '' }
        ],
        // Dance category (new) with multiple slides
        'dance': [
            { title: 'Never miss out on a class', image: 'assets/dance1.jpeg', text: 'Customer Reminder' },
            { title: 'Treat your loyal customers', image: 'assets/dance2.jpeg', text: 'Offers for Customers' }
        ],
        'tech': [
            { title: 'Updates', image: 'assets/kitethree.jpeg', text: 'customer updates' },
            { title: 'Newsletter', image: 'assets/mindscript.jpeg', text: 'Do not limit your creativity' }
        ],
        'cleaning-service': [
            { title: 'Updates', image: 'assets/kitethree.jpeg', text: '' },
            { title: 'Newsletter', image: 'assets/kitethree.jpeg', text: 'Do not limit your creativity' }
        ],
        'fitness': [
            { title: 'Updates', image: 'assets/kiteone.jpeg', text: '' },
            { title: 'Newsletter', image: 'assets/kitetwo.jpeg', text: 'Do not limit your creativity' }
        ]
    };

    // Active slides is the array currently being shown by the carousel
    let activeSlides = defaultSlides.slice();
    let currentSlide = 0;
    let isCarouselActive = false; // Carousel is inactive until a category button is clicked

    // Get carousel elements
    const carouselArrowLeft = document.getElementById('carouselArrowLeft');
    const carouselArrowRight = document.getElementById('carouselArrowRight');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const carouselContent = document.getElementById('carouselContent');
    const indicators = document.querySelectorAll('.carousel-indicators .indicator');

    if (!carouselContent || !carouselArrowLeft || !carouselArrowRight) {
        console.log('Carousel elements not found, skipping initialization');
        console.log('carouselArrowLeft:', carouselArrowLeft);
        console.log('carouselArrowRight:', carouselArrowRight);
        console.log('carouselContent:', carouselContent);
        return;
    }

    console.log('✅ Carousel initialized successfully');

    // Function to update carousel display
    function updateCarousel() {
        const slide = activeSlides[currentSlide];
        console.log('Updating carousel to slide:', currentSlide, slide.title);

        // Update all slide elements with a fade transition for the image
        const slideTitle = document.querySelector('.slide-title');
        const slideImage = document.querySelector('.slide-image');
        const slideText = document.querySelector('.slide-text');

        if (slideTitle) {
            slideTitle.style.transition = 'opacity 300ms ease';
            slideTitle.style.opacity = '0';
        }
        if (slideText) {
            slideText.style.transition = 'opacity 300ms ease';
            slideText.style.opacity = '0';
        }

        // update title/text after brief fade-out
        setTimeout(function () {
            if (slideTitle) {
                slideTitle.textContent = slide.title;
                slideTitle.style.opacity = '1';
            }
            if (slideText) {
                slideText.textContent = slide.text;
                slideText.style.opacity = '1';
            }
        }, 220);

        if (slideImage) {
            // fade out, change src, then fade in
            slideImage.style.transition = 'opacity 350ms ease';
            slideImage.style.opacity = '0';

            const onFadeOut = function () {
                slideImage.removeEventListener('transitionend', onFadeOut);
                // swap src
                slideImage.src = slide.image;
                slideImage.alt = slide.title;
                // when new image loads, fade in
                slideImage.onload = function () {
                    // small delay to ensure browser painted the new image
                    requestAnimationFrame(function () {
                        slideImage.style.opacity = '1';
                        slideImage.onload = null;
                    });
                };
            };

            // If image already fully opaque and transitionend won't fire, force run
            slideImage.addEventListener('transitionend', onFadeOut);
            // In case opacity transition doesn't trigger (e.g., first load), set timeout as fallback
            setTimeout(function () {
                if (slideImage.style.opacity === '0') {
                    // ensure handler runs
                    onFadeOut();
                }
            }, 400);
        }

        // Update active indicators
        const indicatorElems = document.querySelectorAll('.carousel-indicators .indicator');
        indicatorElems.forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    // Arrow click handlers
    carouselArrowLeft.addEventListener('click', function () {
        if (isCarouselActive) {
            currentSlide = (currentSlide - 1 + activeSlides.length) % activeSlides.length;
            updateCarousel();
        }
    });

    carouselArrowRight.addEventListener('click', function () {
        if (isCarouselActive) {
            currentSlide = (currentSlide + 1) % activeSlides.length;
            updateCarousel();
        }
    });

    // Category button handlers
    categoryButtons.forEach(button => {
        button.addEventListener('click', function () {
            const category = this.dataset.category;

            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Activate carousel for ALL category buttons
            isCarouselActive = true;

            // Pick slides for this category if available, otherwise use default
            const slidesForCategory = categorySlidesMap[category] || defaultSlides;
            activeSlides = slidesForCategory.slice();

            // Rebuild indicators to match the number of slides
            rebuildIndicators();

            // Reset to first slide when any category button is clicked
            currentSlide = 0;
            updateCarousel();
        });
    });

    // Indicator click handlers
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function () {
            if (isCarouselActive) {
                currentSlide = index;
                updateCarousel();
            }
        });
    });

    // Rebuild indicators dynamically based on activeSlides length
    function rebuildIndicators() {
        const container = document.querySelector('.carousel-indicators');
        if (!container) return;
        container.innerHTML = '';
        for (let i = 0; i < activeSlides.length; i++) {
            const span = document.createElement('span');
            span.className = 'indicator' + (i === 0 ? ' active' : '');
            span.setAttribute('data-slide', String(i));
            span.addEventListener('click', function () {
                if (isCarouselActive) {
                    currentSlide = i;
                    updateCarousel();
                }
            });
            container.appendChild(span);
        }
    }

    // Initialize carousel on page load (use kites category slides)
    // Activate carousel since kites button is active by default
    isCarouselActive = true;
    const kitesSlides = categorySlidesMap['kites'] || defaultSlides;
    activeSlides = kitesSlides.slice();
    rebuildIndicators();
    updateCarousel();
});
