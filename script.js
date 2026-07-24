document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }

    // 2. Sticky Header
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.classList.add('glass-header');
            header.classList.remove('bg-white');
        } else {
            header.classList.remove('glass-header');
            header.classList.add('bg-white');
        }
    });

    // 3. FAQ Accordion
    const faqButtons = document.querySelectorAll('.faq-btn');
    faqButtons.forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            const icon = button.querySelector('i');
            
            // Close all others
            document.querySelectorAll('.faq-content').forEach(item => {
                if(item !== content) {
                    item.classList.add('hidden');
                    item.previousElementSibling.querySelector('i').style.transform = 'rotate(0deg)';
                }
            });

            // Toggle current
            content.classList.toggle('hidden');
            if (content.classList.contains('hidden')) {
                icon.style.transform = 'rotate(0deg)';
            } else {
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });

    // 4. Form Validation
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btnSubmit = form.querySelector('button[type="submit"]');
            btnSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Sender...';
            btnSubmit.disabled = true;

            setTimeout(() => {
                form.innerHTML = `
                    <div class="bg-green-50 border-l-4 border-green-500 p-6 rounded-md">
                        <div class="flex items-center">
                            <i class="fa-solid fa-check-circle text-green-500 text-2xl mr-3"></i>
                            <div>
                                <h3 class="text-green-800 font-bold text-lg">Takk for din henvendelse!</h3>
                                <p class="text-green-700 mt-1">Vi har mottatt meldingen din og vil kontakte deg snarest.</p>
                            </div>
                        </div>
                    </div>
                `;
            }, 1500);
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const header = document.getElementById('main-header');

    // 1. تشغيل قائمة الجوال
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // تغيير أيقونة البرجر إلى علامة X
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            }
        });
    }

    // 2. تأثير الـ Header عند التمرير للأسفل (Scroll)
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('shadow-lg', 'bg-brand-bg/95');
                header.classList.remove('bg-brand-bg/80');
            } else {
                header.classList.remove('shadow-lg', 'bg-brand-bg/95');
                header.classList.add('bg-brand-bg/80');
            }
        });
    }
});