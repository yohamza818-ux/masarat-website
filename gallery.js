// ===== معرض الصور - JavaScript =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== تصفية المعرض =====
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // إزالة الحالة النشطة من جميع الأزرار
            filterBtns.forEach(b => b.classList.remove('active'));
            // إضافة الحالة النشطة للزر المنقر
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // تصفية العناصر
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    item.classList.remove('hidden');
                    // إضافة تأثير الظهور
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                        item.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
    
    // ===== Lightbox =====
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxIcon = document.getElementById('lightboxIcon');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    
    // بيانات الصور
    const galleryData = {
        captains: [
            { icon: 'fa-user-tie', title: 'كابتن محمد', desc: 'مندوب توصيل محترف مع خبرة 5 سنوات' },
            { icon: 'fa-users', title: 'فريق التوصيل', desc: 'كباتن محترفون يعملون بكفاءة وتفان' },
            { icon: 'fa-id-card', title: 'التدريب', desc: 'جلسات تدريبية مستمرة لتطوير المهارات' }
        ],
        offices: [
            { icon: 'fa-building', title: 'المقر الرئيسي', desc: 'الرياض - حي العليا، مبنى حديث ومجهز بأحدث التقنيات' },
            { icon: 'fa-door-open', title: 'غرفة العمليات', desc: 'مركز التحكم والإدارة المتطور الذي يدير آلاف الطلبات يومياً' },
            { icon: 'fa-city', title: 'فرع جدة', desc: 'حي الفيصلية، أحد أكبر فروعنا في المملكة' }
        ],
        vehicles: [
            { icon: 'fa-truck', title: 'أسطول التوصيل', desc: 'مركبات حديثة ومجهزة بأنظمة تتبع GPS متطورة' },
            { icon: 'fa-motorcycle', title: 'دراجات التوصيل', desc: 'للتوصيل السريع داخل المدن والشوارع الضيقة' },
            { icon: 'fa-van-shuttle', title: 'شاحنات النقل', desc: 'للشحنات الكبيرة والتوصيل بين المدن' }
        ],
        operations: [
            { icon: 'fa-box-open', title: 'التعبئة والتغليف', desc: 'عمليات التجهيز والتعبئة الاحترافية للحفاظ على سلامة البضائع' },
            { icon: 'fa-warehouse', title: 'المستودعات', desc: 'مستودعات مجهزة بأنظمة تخزين حديثة وآمنة' },
            { icon: 'fa-handshake', title: 'تسليم الطلبات', desc: 'خدمة عملاء مميزة وتسليم احترافي مع الابتسامة' }
        ]
    };
    
    let currentCategory = '';
    let currentIndex = 0;
    
    // فتح Lightbox
    window.openLightbox = function(category, index) {
        currentCategory = category;
        currentIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    // تحديث محتوى Lightbox
    function updateLightboxContent() {
        const data = galleryData[currentCategory][currentIndex];
        lightboxIcon.className = `fas ${data.icon}`;
        lightboxTitle.textContent = data.title;
        lightboxDesc.textContent = data.desc;
    }
    
    // إغلاق Lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    // النقر على الخلفية
    if (lightbox) {
        lightbox.addEventListener('click', function(event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // الصورة السابقة
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + galleryData[currentCategory].length) % galleryData[currentCategory].length;
            updateLightboxContent();
        });
    }
    
    // الصورة التالية
    if (lightboxNext) {
        lightboxNext.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % galleryData[currentCategory].length;
            updateLightboxContent();
        });
    }
    
    // التحكم بلوحة المفاتيح
    document.addEventListener('keydown', function(event) {
        if (!lightbox.classList.contains('active')) return;
        
        switch(event.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                currentIndex = (currentIndex + 1) % galleryData[currentCategory].length;
                updateLightboxContent();
                break;
            case 'ArrowRight':
                currentIndex = (currentIndex - 1 + galleryData[currentCategory].length) % galleryData[currentCategory].length;
                updateLightboxContent();
                break;
        }
    });
    
    // تأثير عند تحميل الصفحة
    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, index * 50);
    });
});