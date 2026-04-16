document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Header Style on Scroll ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Image Slider Logic ---
    const sliderInner = document.querySelector('.slider-inner');
    const slides = Array.from(sliderInner.children);
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const dotsContainer = document.getElementById('slider-dots');
    let currentIndex = 0;
    let slideInterval;

    if (slides.length > 0) {
        // Create dots for each slide
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(index);
                resetInterval();
            });
            dotsContainer.appendChild(dot);
        });
        
        const dots = Array.from(dotsContainer.children);

        // Function to go to a specific slide
        function goToSlide(index) {
            if (index < 0) {
                index = slides.length - 1;
            } else if (index >= slides.length) {
                index = 0;
            }
            sliderInner.style.transform = `translateX(-${index * 100}%)`;
            currentIndex = index;
            updateDots();
        }

        // Update the active dot
        function updateDots() {
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        // Event listeners for next/prev buttons
        nextBtn.addEventListener('click', () => {
            goToSlide(currentIndex + 1);
            resetInterval();
        });

        prevBtn.addEventListener('click', () => {
            goToSlide(currentIndex - 1);
            resetInterval();
        });
        
        // Auto-play functionality
        const startInterval = () => {
            slideInterval = setInterval(() => {
                goToSlide(currentIndex + 1);
            }, 5000); // Change slide every 5 seconds
        };

        const resetInterval = () => {
            clearInterval(slideInterval);
            startInterval();
        };

        startInterval();
    }

    // --- 3. Fade-in Animations on Scroll ---
    const fadeInElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Optional: stop observing once visible
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    fadeInElements.forEach(el => {
        observer.observe(el);
    });

    // --- 4. Mobile Menu Toggle ---
    const mobileMenuButton = document.querySelector('.md\\:hidden button');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // --- 5. Basic Form Handling (for demonstration) ---
    const contactForm = document.querySelector('#contact form');
    const aadhaarButton = document.querySelector('#account button[type="submit"]');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset(); // Clear the form
        });
    }

    if (aadhaarButton) {
        aadhaarButton.addEventListener('click', (e) => {
            e.preventDefault();
            const aadhaarInput = document.getElementById('aadhaar');
            if(aadhaarInput.value) {
                alert('Aadhaar verification request submitted for ' + aadhaarInput.value);
                aadhaarInput.value = ''; // Clear the input
            } else {
                alert('Please enter your Aadhaar number.');
            }
        });
    }
});