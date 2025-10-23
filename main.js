// ===== مسارات الديرة - JavaScript الرئيسي =====

// ===== التعامل مع شريط التنقل =====
document.addEventListener('DOMContentLoaded', function() {
    
    // عناصر التنقل
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    
    // تبديل القائمة في الموبايل
    if (navbarToggle) {
        navbarToggle.addEventListener('click', function() {
            navbarMenu.classList.toggle('active');
            
            // تأثير على الأيقونة
            const spans = this.querySelectorAll('span');
            spans[0].style.transform = navbarMenu.classList.contains('active') 
                ? 'rotate(45deg) translate(5px, 5px)' 
                : 'none';
            spans[1].style.opacity = navbarMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navbarMenu.classList.contains('active') 
                ? 'rotate(-45deg) translate(7px, -6px)' 
                : 'none';
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    const navLinks = document.querySelectorAll('.navbar-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navbarMenu.classList.remove('active');
                
                // إعادة الأيقونة لحالتها الطبيعية
                const spans = navbarToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navbar') && navbarMenu.classList.contains('active')) {
            navbarMenu.classList.remove('active');
            
            const spans = navbarToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // تأثير التمرير على شريط التنقل
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });
});

// ===== Modal التسجيل =====
document.addEventListener('DOMContentLoaded', function() {
    
    const registerModal = document.getElementById('registerModal');
    const registerBtns = document.querySelectorAll('#registerBtn, #heroRegisterBtn, #joinRegisterBtn, #ctaRegisterBtn');
    const modalClose = document.getElementById('modalClose');
    
    // فتح Modal
    registerBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', function() {
                registerModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
    });
    
    // إغلاق Modal
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            registerModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // إغلاق عند النقر على الخلفية
    if (registerModal) {
        registerModal.addEventListener('click', function(event) {
            if (event.target === registerModal) {
                registerModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // إغلاق بزر ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && registerModal.classList.contains('active')) {
            registerModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// ===== Smooth Scroll =====
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#' && targetId !== '#!') {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ===== زر الانتقال إلى الأعلى =====
document.addEventListener('DOMContentLoaded', function() {
    
    // إنشاء الزر
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'الانتقال إلى الأعلى');
    document.body.appendChild(scrollTopBtn);
    
    // إضافة الأنماط
    const style = document.createElement('style');
    style.textContent = `
        .scroll-top-btn {
            position: fixed;
            bottom: 30px;
            left: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #1e3a8a, #2563eb);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            box-shadow: 0 4px 12px rgba(30, 58, 138, 0.3);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
        }
        
        .scroll-top-btn.show {
            opacity: 1;
            visibility: visible;
        }
        
        .scroll-top-btn:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 20px rgba(30, 58, 138, 0.4);
        }
        
        @media (max-width: 768px) {
            .scroll-top-btn {
                width: 45px;
                height: 45px;
                bottom: 20px;
                left: 20px;
                font-size: 1rem;
            }
        }
    `;
    document.head.appendChild(style);
    
    // إظهار/إخفاء الزر
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    // التمرير إلى الأعلى
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// ===== تأثيرات Intersection Observer =====
document.addEventListener('DOMContentLoaded', function() {
    
    // إنشاء Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر
    const animatedElements = document.querySelectorAll('.section, .stat-card, .branch-card, .partner-item, .feature-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// ===== تحميل lenient للصفحة =====
window.addEventListener('load', function() {
    // إخفاء شاشة التحميل إذا كانت موجودة
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
    
    // تفعيل التأثيرات
    document.body.classList.add('loaded');
});