document.addEventListener('DOMContentLoaded', () => {
    // ==== Set Current Year in Footer ====
    document.getElementById('year').textContent = new Date().getFullYear();

    // ==== Theme Toggle (Light, Dark, Glass) ====
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    const applyTheme = (theme) => {
        document.body.classList.remove('dark-theme', 'glass-theme');
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            themeIcon.className = 'fa-solid fa-sun';
            themeToggle.title = "Switch to Glass Mode";
        } else if (theme === 'glass') {
            document.body.classList.add('glass-theme');
            themeIcon.className = 'fa-solid fa-wand-magic-sparkles';
            themeToggle.title = "Switch to Light Mode";
        } else {
            // light mode
            themeIcon.className = 'fa-solid fa-moon';
            themeToggle.title = "Switch to Dark Mode";
        }
    };

    // Check for saved theme in localStorage
    const currentTheme = localStorage.getItem('theme') || 'light';
    applyTheme(currentTheme);

    themeToggle.addEventListener('click', () => {
        let nextTheme = 'light';
        if (document.body.classList.contains('glass-theme')) {
            nextTheme = 'light';
        } else if (document.body.classList.contains('dark-theme')) {
            nextTheme = 'glass';
        } else {
            nextTheme = 'dark';
        }
        applyTheme(nextTheme);
        localStorage.setItem('theme', nextTheme);
    });

    // ==== Sticky Navbar & Active State ====
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Scroll Progress Bar Logic
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById("scroll-progress").style.width = scrolled + "%";

        // Progress Ring Logic
        const circle = document.querySelector('.progress-ring__circle');
        if (circle) {
            const radius = circle.r.baseVal.value;
            const circumference = radius * 2 * Math.PI;
            const offset = circumference - (scrolled / 100) * circumference;
            circle.style.strokeDashoffset = offset;
        }

        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to Top Button visibility
        const backToTop = document.getElementById('back-to-top');
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });

        // Background Parallax Effect
        const pharmacyBg = document.querySelector('.pharmacy-bg');
        if (pharmacyBg) {
            const scrollValue = window.scrollY;
            pharmacyBg.style.transform = `translateY(${scrollValue * 0.2}px)`;
        }
    });

    // ==== Mobile Menu Toggle ====
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            mobileBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
        });
    });

    // ==== Scroll Reveal Animation with Stagger ====
    const revealElements = document.querySelectorAll('.glassmorphism, .section-header');
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    let delay = 0;
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            setTimeout(() => {
                entry.target.classList.add('visible');
                
                // Animate progress bars
                if (entry.target.classList.contains('skill-category')) {
                    const progressBars = entry.target.querySelectorAll('.progress');
                    progressBars.forEach(bar => {
                        const targetWidth = bar.style.width;
                        bar.style.width = '0';
                        setTimeout(() => {
                            bar.style.width = targetWidth;
                        }, 200);
                    });
                }
            }, delay);
            delay += 150; 
            
            observer.unobserve(entry.target);
        });
        
        setTimeout(() => { delay = 0; }, entries.length * 150 + 50);
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==== Number Counter Animation ====
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(!entry.isIntersecting) return;
            
            const target = +entry.target.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if(current < target) {
                    entry.target.innerText = target % 1 !== 0 ? current.toFixed(2) : Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    entry.target.innerText = target;
                }
            };
            updateCounter();
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));

    // ==== Contact Form Submission ====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
                btn.style.background = 'var(--secondary-color)';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // ==== vCard Generation ====
    const downloadVCard = () => {
        const vcard = `BEGIN:VCARD\nVERSION:3.0\nN:Patel;Riddhi;;;\nFN:Riddhi Patel\nORG:Zentiva Private Limited\nTITLE:Pharmacy Student & Production Intern\nTEL;TYPE=WORK,VOICE:+919054628369\nEMAIL:ridhipatel11243@gmail.com\nADR;TYPE=WORK:;;Bharuch;Gujarat;;;India\nEND:VCARD`;
        const blob = new Blob([vcard], { type: "text/vcard" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = "Riddhi_Patel_Contact.vcf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const vcardBtn = document.getElementById('vcard-btn');
    const vcardBtnContact = document.getElementById('vcard-btn-contact');
    
    if(vcardBtn) vcardBtn.addEventListener('click', downloadVCard);
    if(vcardBtnContact) vcardBtnContact.addEventListener('click', downloadVCard);

    // Multi-Title Typewriter Logic
    const typewriterElement = document.getElementById('typewriter-text');
    const roles = ["Pharmacy Student", "Future Pharmacist", "Research Enthusiast", "Production Intern"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type(); // Start the typewriter

    // Back to Top Click
    const backToTop = document.getElementById('back-to-top');
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Copy Email Logic
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = document.getElementById('email-text').textContent;
            navigator.clipboard.writeText(email).then(() => {
                showToast("Email copied to clipboard!");
                const originalContent = copyEmailBtn.innerHTML;
                copyEmailBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                setTimeout(() => {
                    copyEmailBtn.innerHTML = originalContent;
                }, 2000);
            });
        });
    }

    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 500);
        }, 3000);
    }
});

// ==== Modal Functions (Global Scope) ====
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
    setTimeout(() => {
        document.getElementById(modalId).style.opacity = '1';
        document.querySelector(`#${modalId} .modal-content`).style.transform = 'scale(1)';
    }, 10);
}

function closeModal(modalId) {
    document.getElementById(modalId).style.opacity = '0';
    document.querySelector(`#${modalId} .modal-content`).style.transform = 'scale(0.8)';
    setTimeout(() => {
        document.getElementById(modalId).style.display = 'none';
    }, 300);
}

// Close modal on outside click
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target.id);
    }
}

// ==== Preloader Logic ====
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000); // 1s minimal load time for aesthetic
});
