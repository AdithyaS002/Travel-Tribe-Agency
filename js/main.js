/* -------------------------------------------------------------
   TRAVEL TRIBE AGENCY - INTERACTIVE LOGIC
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Header Scroll Effect & Active Section Tracking ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const handleScroll = () => {
        // Toggle header scrolled class
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active link tracking on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // adjust offset for header height
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}` || 
                    (currentSectionId === 'hero' && link.getAttribute('href') === '#')) {
                    link.classList.add('active');
                }
            });
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger on load
    
    // --- 2. Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const headerLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');
    
    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'initial';
    };
    
    const closeMenu = () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'initial';
    };
    
    hamburger.addEventListener('click', toggleMenu);
    
    headerLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close mobile menu if clicked outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target) && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });

    // --- 3. Package Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const packageCards = document.querySelectorAll('.package-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            packageCards.forEach(card => {
                const categories = card.getAttribute('data-categories').split(' ');
                
                // Animate transition
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9) translateY(10px)';
                card.style.transition = 'opacity 0.3s, transform 0.3s';
                
                setTimeout(() => {
                    if (filterValue === 'all' || categories.includes(filterValue)) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // --- 4. Package Quick Booking Trigger ---
    const bookButtons = document.querySelectorAll('.book-btn');
    const destinationSelect = document.getElementById('destination');
    
    bookButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pkgName = btn.getAttribute('data-package');
            if (destinationSelect) {
                destinationSelect.value = pkgName;
            }
        });
    });

    // --- 5. EmailJS Integration ---
    const inquiryForm = document.getElementById('inquiry-form');
    const submitBtn = document.getElementById('submit-btn');
    const successMsg = document.getElementById('form-success');
    const errorMsg = document.getElementById('form-error');

    // EmailJS credentials keys configuration - Replace with your own keys
    const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; 
    const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
    const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

    if (inquiryForm) {
        // Initialize EmailJS browser SDK
        if (typeof emailjs !== 'undefined') {
            if (EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
                emailjs.init(EMAILJS_PUBLIC_KEY);
            }
        }

        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Toggle loading class & disable submit button
            submitBtn.classList.add('submitting');
            submitBtn.disabled = true;
            successMsg.style.display = 'none';
            errorMsg.style.display = 'none';
            
            // Check if placeholder is being used
            if (EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY" || 
                EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID" || 
                EMAILJS_TEMPLATE_ID === "YOUR_TEMPLATE_ID") {
                
                console.warn("EmailJS credentials are still using placeholders. Simulating inquiry submission...");
                
                // Mock form submission success with a loading timeout
                setTimeout(() => {
                    submitBtn.classList.remove('submitting');
                    submitBtn.disabled = false;
                    successMsg.style.display = 'flex';
                    inquiryForm.reset();
                    
                    // Smooth scroll to status message
                    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                    }, 8000);
                }, 1500);
                
            } else {
                // EmailJS Live integration using SDK
                emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, inquiryForm)
                    .then(() => {
                        submitBtn.classList.remove('submitting');
                        submitBtn.disabled = false;
                        successMsg.style.display = 'flex';
                        inquiryForm.reset();
                        
                        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        
                        setTimeout(() => {
                            successMsg.style.display = 'none';
                        }, 8000);
                    })
                    .catch((error) => {
                        console.error("EmailJS Error: ", error);
                        submitBtn.classList.remove('submitting');
                        submitBtn.disabled = false;
                        errorMsg.style.display = 'flex';
                        
                        errorMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
            }
        });
    }

    // --- 6. Newsletter Signup Simulation ---
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterSuccess = document.getElementById('newsletter-success');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('.newsletter-input');
            
            if (input.value.trim() !== '') {
                newsletterSuccess.style.display = 'block';
                input.value = '';
                
                setTimeout(() => {
                    newsletterSuccess.style.display = 'none';
                }, 5000);
            }
        });
    }

    // --- 7. Scroll Animation Observer ---
    // Make elements slide in / fade in dynamically as they scroll into view
    const revealElements = () => {
        const reveals = document.querySelectorAll('.package-card, .feature-card, .testimonial-card, .inquiry-info-box, .form-wrapper, .section-header');
        
        // Add reveal classes dynamically
        reveals.forEach(el => {
            el.classList.add('reveal');
        });
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Trigger only once
                }
            });
        }, {
            threshold: 0.1, // trigger when 10% of element is in viewport
            rootMargin: "0px 0px -50px 0px" // trigger slightly before entering viewport
        });
        
        reveals.forEach(el => {
            observer.observe(el);
        });
    };
    
    revealElements();
});
