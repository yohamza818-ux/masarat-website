// ===== صفحة تواصل معنا - JavaScript =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== نموذج الاتصال =====
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع البيانات
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // محاكاة إرسال النموذج
            console.log('تم إرسال النموذج:', formData);
            
            // إخفاء النموذج وإظهار رسالة النجاح
            contactForm.style.display = 'none';
            formSuccess.classList.add('show');
            
            // إعادة تعيين النموذج بعد 5 ثواني
            setTimeout(() => {
                formSuccess.classList.remove('show');
                contactForm.style.display = 'flex';
                contactForm.reset();
            }, 5000);
        });
    }
    
    // ===== التحقق من الحقول =====
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            // السماح بالأرقام فقط
            this.value = this.value.replace(/[^0-9]/g, '');
            
            // التحقق من صيغة رقم الجوال السعودي
            if (this.value.length > 0) {
                if (!this.value.startsWith('05') && !this.value.startsWith('5')) {
                    this.setCustomValidity('يجب أن يبدأ رقم الجوال بـ 05');
                } else if (this.value.length > 10) {
                    this.value = this.value.slice(0, 10);
                } else {
                    this.setCustomValidity('');
                }
            }
        });
    }
    
    // ===== الأسئلة الشائعة (FAQ) =====
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // إغلاق جميع الأسئلة الأخرى
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // تبديل السؤال الحالي
            item.classList.toggle('active');
        });
    });
    
    // ===== تأثيرات التحميل =====
    const quickInfoCards = document.querySelectorAll('.quick-info-card');
    
    quickInfoCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // ===== تأثيرات بطاقات معلومات الاتصال =====
    const contactDetailItems = document.querySelectorAll('.contact-detail-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });
    
    contactDetailItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
    
    // ===== تأثيرات FAQ =====
    faqItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 80);
    });
    
    // ===== تحسين تجربة الخريطة =====
    const mapWrapper = document.querySelector('.map-wrapper');
    
    if (mapWrapper) {
        const mapObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }
            });
        }, { threshold: 0.2 });
        
        mapWrapper.style.opacity = '0';
        mapWrapper.style.transform = 'scale(0.95)';
        mapWrapper.style.transition = 'all 0.8s ease';
        mapObserver.observe(mapWrapper);
    }
    
    // ===== تفعيل تلميحات النموذج =====
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
});