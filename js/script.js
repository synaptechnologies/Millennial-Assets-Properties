// Document Ready
document.addEventListener('DOMContentLoaded', function() {
    // Navbar Toggle
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');
    const body = document.body;
    
    navbarToggle.addEventListener('click', function() {
        navbarMenu.classList.toggle('active');
        navbarToggle.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        // Close menu when clicking on a link
        const menuLinks = document.querySelectorAll('.navbar-menu li a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbarMenu.classList.remove('active');
                navbarToggle.classList.remove('active');
                body.classList.remove('menu-open');
            });
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = navbarMenu.contains(event.target);
        const isClickOnToggle = navbarToggle.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnToggle && navbarMenu.classList.contains('active')) {
            navbarMenu.classList.remove('active');
            navbarToggle.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });
    
    // Sticky Navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Property Filter
    const propertyType = document.getElementById('property-type');
    const sortBy = document.getElementById('sort-by');
    const propertyCards = document.querySelectorAll('.property-card');
    
    if (propertyType && sortBy) {
        propertyType.addEventListener('change', filterProperties);
        sortBy.addEventListener('change', sortProperties);
    }
    
    function filterProperties() {
        const typeValue = propertyType.value;
        
        propertyCards.forEach(card => {
            if (typeValue === 'all' || card.dataset.type === typeValue) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    function sortProperties() {
        const sortValue = sortBy.value;
        const propertiesContainer = document.querySelector('.properties-grid');
        const cardsArray = Array.from(propertyCards);
        
        cardsArray.sort((a, b) => {
            const priceA = parseInt(a.dataset.price);
            const priceB = parseInt(b.dataset.price);
            
            if (sortValue === 'price-low') {
                return priceA - priceB;
            } else if (sortValue === 'price-high') {
                return priceB - priceA;
            } else {
                return 0;
            }
        });
        
        // Remove all cards from container
        while (propertiesContainer.firstChild) {
            propertiesContainer.removeChild(propertiesContainer.firstChild);
        }
        
        // Add sorted cards back to container
        cardsArray.forEach(card => {
            propertiesContainer.appendChild(card);
        });
    }
    
    // Referral Form Validation
    const referralForm = document.getElementById('referral-form');
    const formMessage = document.getElementById('form-message');
    
    if (referralForm) {
        referralForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const referrerName = document.getElementById('referrer-name').value.trim();
            const referrerPhone = document.getElementById('referrer-phone').value.trim();
            const referrerEmail = document.getElementById('referrer-email').value.trim();
            const buyerName = document.getElementById('buyer-name').value.trim();
            const buyerPhone = document.getElementById('buyer-phone').value.trim();
            const buyerEmail = document.getElementById('buyer-email').value.trim();
            
            if (!referrerName || !referrerPhone || !referrerEmail || !buyerName || !buyerPhone || !buyerEmail) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(referrerEmail) || !emailRegex.test(buyerEmail)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // Phone validation (simple check for numbers and basic length)
            const phoneRegex = /^[0-9]{8,15}$/;
            if (!phoneRegex.test(referrerPhone.replace(/\s/g, '')) || !phoneRegex.test(buyerPhone.replace(/\s/g, ''))) {
                showFormMessage('Please enter a valid phone number.', 'error');
                return;
            }
            
            // If validation passes, show success message
            showFormMessage('Thank you for your referral! We will contact you shortly.', 'success');
            referralForm.reset();
        });
    }
    
    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
    
    // Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    const contactFormMessage = document.getElementById('contact-form-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !message) {
                showContactFormMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showContactFormMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // If validation passes, show success message
            showContactFormMessage('Thank you for your message! We will get back to you soon.', 'success');
            contactForm.reset();
        });
    }
    
    function showContactFormMessage(message, type) {
        contactFormMessage.textContent = message;
        contactFormMessage.className = 'form-message ' + type;
        contactFormMessage.style.display = 'block';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            contactFormMessage.style.display = 'none';
        }, 5000);
    }
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Toggle active class on clicked item
            item.classList.toggle('active');
            
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
        });
    });
    
    // Add scroll animations
    document.addEventListener('DOMContentLoaded', function() {
        // Elements to animate on scroll
        const animatedElements = document.querySelectorAll('.feature-card, .property-card, .project-card, .team-member, .gallery-item');
        
        // Function to check if element is in viewport
        function isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
        
        // Function to handle scroll animation
        function handleScrollAnimation() {
            animatedElements.forEach(element => {
                if (isInViewport(element)) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
            });
        }
        
        // Initial check on page load
        handleScrollAnimation();
        
        // Check on scroll
        window.addEventListener('scroll', handleScrollAnimation);
        
        // Add smooth scrolling to all links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Add parallax effect to hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            window.addEventListener('scroll', () => {
                const scrollPosition = window.pageYOffset;
                hero.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
            });
        }
        
        // Add hover effect to buttons
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    });

    // Gallery Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Gallery Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const closeLightbox = document.querySelector('.close-lightbox');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h3').textContent;
            const description = item.querySelector('p').textContent;
            
            lightboxImg.src = img.src;
            lightboxTitle.textContent = title;
            lightboxDescription.textContent = description;
            
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});