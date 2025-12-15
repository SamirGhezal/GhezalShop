// Translations
const translations = {
    ar: {
        site_name: "Samir SHOP",
        nav_home: "الرئيسية",
        nav_featured: "مميز",
        nav_books: "الكتب",
        nav_contact: "اتصل بنا",
        hero_badge: "مجموعة جديدة 2024",
        hero_title: "اكتشف عالم المعرفة الرقمية",
        hero_subtitle: "مكتبة واسعة من الكتب الإلكترونية في مختلف المجالات، متاحة بين يديك في أي وقت وفي أي مكان.",
        hero_cta: "تصفح الكتب",
        hero_more: "اقرأ المزيد",
        stat_books: "كتاب",
        stat_readers: "قارئ",
        categories_title: "تصفح حسب القسم",
        shop_title: "أحدث الإصدارات",
        filter_all: "الكل",
        filter_tech: "تكنولوجيا",
        filter_novel: "روايات",
        filter_business: "أعمال",
        feature_instant_title: "تحميل فوري",
        feature_instant_desc: "احصل على كتابك مباشرة بعد الدفع",
        feature_secure_title: "دفع آمن",
        feature_secure_desc: "نضمن لك حماية كاملة لبياناتك",
        feature_support_title: "دعم متواصل",
        feature_support_desc: "فريق جاهز لمساعدتك 24/7",
        newsletter_title: "اشترك في قائمتنا البريدية",
        newsletter_desc: "احصل على أحدث الكوبونات والخصومات مباشرة إلى بريدك",
        newsletter_btn: "اشتراك",
        footer_desc: "وجهتك الأولى للكتب الإلكترونية العربية والعالمية.",
        footer_links: "روابط سريعة",
        footer_social: "تابعنا",
        cat_tech: "تكنولوجيا",
        cat_novel: "أدب",
        cat_business: "بيزنس",
        cat_art: "فنون",
        price_currency: "دولار"
    },
    en: {
        site_name: "Samir SHOP",
        nav_home: "Home",
        nav_featured: "Featured",
        nav_books: "Books",
        nav_contact: "Contact",
        hero_badge: "New Collection 2024",
        hero_title: "Discover Digital Knowledge",
        hero_subtitle: "A vast library of ebooks in various fields, available at your fingertips anytime, anywhere.",
        hero_cta: "Browse Books",
        hero_more: "Read More",
        stat_books: "Books",
        stat_readers: "Readers",
        categories_title: "Browse by Category",
        shop_title: "Latest Releases",
        filter_all: "All",
        filter_tech: "Tech",
        filter_novel: "Novels",
        filter_business: "Business",
        feature_instant_title: "Instant Download",
        feature_instant_desc: "Get your book immediately after payment",
        feature_secure_title: "Secure Payment",
        feature_secure_desc: "We ensure full protection for your data",
        feature_support_title: "24/7 Support",
        feature_support_desc: "Team ready to help you anytime",
        newsletter_title: "Subscribe to Newsletter",
        newsletter_desc: "Get the latest coupons and discounts directly to your inbox",
        newsletter_btn: "Subscribe",
        footer_desc: "Your primary destination for Arabic and International ebooks.",
        footer_links: "Quick Links",
        footer_social: "Follow Us",
        cat_tech: "Technology",
        cat_novel: "Literature",
        cat_business: "Business",
        cat_art: "Arts",
        price_currency: "$"
    }
};

// Mock Data
const categories = [
    { id: 'tech', icon: 'fa-microchip', name_ar: 'تكنولوجيا', name_en: 'Technology' },
    { id: 'novel', icon: 'fa-book-open', name_ar: 'أدب وروايات', name_en: 'Literature' },
    { id: 'business', icon: 'fa-chart-line', name_ar: 'أعمال', name_en: 'Business' },
    { id: 'art', icon: 'fa-palette', name_ar: 'فنون', name_en: 'Arts' }
];

const products = [
    {
        id: 1,
        title_ar: "مستقبل الذكاء الاصطناعي",
        title_en: "Future of AI",
        author_ar: "أ.ر. شارما",
        author_en: "A.R. Sharma",
        price: 29.99,
        category: "tech",
        image: "assets/tech_cover.png",
        desc_ar: "استكشف أحدث التطورات في عالم الذكاء الاصطناعي وكيف سيشكل مستقبل البشرية، من التعلم الآلي إلى الشبكات العصبية العميقة.",
        desc_en: "Explore the latest advancements in AI and how it will shape humanity's future, from machine learning to deep neural networks."
    },
    {
        id: 2,
        title_ar: "فن عدم الاستسلام",
        title_en: "The Art of Not Giving Up",
        author_ar: "إلارا فانس",
        author_en: "Elara Vance",
        price: 15.50,
        category: "business",
        image: "assets/business_cover.png",
        desc_ar: "دليل عملي وملهم للنجاح في عالم الأعمال والحياة، يقدم استراتيجيات ذهنية للتغلب على العقبات وتحقيق الأهداف.",
        desc_en: "A practical and inspiring guide to success in business and life, offering mental strategies to overcome obstacles and achieve goals."
    },
    {
        id: 3,
        title_ar: "الزمن الجميل",
        title_en: "The Beautiful Time",
        author_ar: "إلارا فانس",
        author_en: "Elara Vance",
        price: 12.00,
        category: "novel",
        image: "assets/novel_cover.png",
        desc_ar: "رواية مؤثرة تأخذك في رحلة عبر الزمن إلى حقبة الخمسينيات، حيث تتشابك قصص الحب والكفاح في مدينة نابضة بالحياة.",
        desc_en: "A moving novel that takes you back to the 1950s, where stories of love and struggle intertwine in a vibrant city."
    },
    {
        id: 4,
        title_ar: "تصميم تجربة المستخدم",
        title_en: "UX Design Mastery",
        author_ar: "سارة علي",
        author_en: "Sarah Ali",
        price: 45.00,
        category: "tech",
        image: "assets/tech_cover.png",
        desc_ar: "المرجع الشامل لكل مصمم يطمح لإنشاء تجارب مستخدم استثنائية، يغطي المبادئ الأساسية وأحدث الأدوات.",
        desc_en: "The comprehensive guide for every designer aspiring to create exceptional user experiences, covering fundamentals and latest tools."
    },
    {
        id: 5,
        title_ar: "ريادة الأعمال للمبتدئين",
        title_en: "Entrepreneurship 101",
        author_ar: "جون سميث",
        author_en: "John Smith",
        price: 22.99,
        category: "business",
        image: "assets/business_cover.png",
        desc_ar: "خطواتك الأولى نحو بناء مشروعك الخاص، من الفكرة إلى التنفيذ، مع نصائح عملية من رواد أعمال ناجحين.",
        desc_en: "Your first steps towards building your own venture, from idea to execution, with practical advice from successful entrepreneurs."
    },
    {
        id: 6,
        title_ar: "تاريخ الفن الحديث",
        title_en: "Modern Art History",
        author_ar: "ليلى محمود",
        author_en: "Laila Mahmoud",
        price: 35.00,
        category: "art",
        image: "assets/art_cover.png",
        desc_ar: "رحلة بصرية ومعرفية عبر أهم الحركات الفنية في العصر الحديث، وتحليل لأبرز الأعمال التي شكلت وعينا الجمالي.",
        desc_en: "A visual and cognitive journey through the most important art movements of the modern era, analyzing works that shaped our aesthetic consciousness."
    }
];

// State
let currentLang = 'ar';

// DOM Elements
const categoryListEl = document.getElementById('category-list');
const productsGridEl = document.getElementById('products-grid');
const langToggleBtn = document.getElementById('lang-toggle');
const langCodeSpan = langToggleBtn.querySelector('.lang-code');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Load saved language
    loadLanguage();
    renderCategories();
    renderProducts();
    updateLanguage();

    // Event Listeners
    langToggleBtn.addEventListener('click', toggleLanguage);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            e.target.classList.add('active');
            // Filter
            const filter = e.target.dataset.filter;
            renderProducts(filter);
        });
    });

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });
});

// Functions
let cartCount = 0;
const cartBadge = document.querySelector('.cart-badge');

function updateCartCount() {
    cartCount++;
    cartBadge.textContent = cartCount;
    cartBadge.classList.add('bump');
    setTimeout(() => cartBadge.classList.remove('bump'), 300);
}

function loadLanguage() {
    const savedLang = localStorage.getItem('site_lang');
    if (savedLang) {
        currentLang = savedLang;
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        langCodeSpan.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    }
}

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('site_lang', currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    langCodeSpan.textContent = currentLang === 'ar' ? 'EN' : 'AR';

    updateLanguage();
    renderCategories(); // Re-render to update names
    renderProducts();   // Re-render to update metadata
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.dataset.i18n;
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Update font family
    if (currentLang === 'en') {
        document.body.style.fontFamily = "'Outfit', sans-serif";
    } else {
        document.body.style.fontFamily = "'Cairo', sans-serif";
    }
}

function renderCategories() {
    categoryListEl.innerHTML = categories.map(cat => `
        <div class="category-card">
            <i class="fa-solid ${cat.icon}"></i>
            <span>${currentLang === 'ar' ? cat.name_ar : cat.name_en}</span>
        </div>
    `).join('');
}

function renderProducts(filter = 'all') {
    const filtered = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    if (filtered.length === 0) {
        productsGridEl.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">
            ${currentLang === 'ar' ? 'لا توجد نتائج' : 'No results found'}
        </p>`;
        return;
    }

    productsGridEl.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${currentLang === 'ar' ? product.title_ar : product.title_en}">
                <div class="product-overlay">
                    <button class="quick-view-btn">
                        ${currentLang === 'ar' ? 'نظرة سريعة' : 'Quick View'}
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">
                    ${getCategoryName(product.category)}
                </span>
                <h3 class="product-title">
                    ${currentLang === 'ar' ? product.title_ar : product.title_en}
                </h3>
                <p class="product-author" style="color:var(--text-muted); font-size:0.9rem; margin-bottom:0.5rem">
                    ${currentLang === 'ar' ? product.author_ar : product.author_en}
                </p>
                <div class="product-meta">
                    <span class="price">
                        ${product.price} ${translations[currentLang].price_currency}
                    </span>
                    <button class="add-btn" onclick="updateCartCount()" aria-label="Add to Cart">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
                <p class="product-desc" style="color:var(--text-muted); font-size:0.85rem; margin-top:0.8rem; height: 60px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;">
                    ${currentLang === 'ar' ? product.desc_ar : product.desc_en}
                </p>
            </div>
        </div>
    `).join('');
}

function getCategoryName(id) {
    const cat = categories.find(c => c.id === id);
    if (!cat) return id;
    return currentLang === 'ar' ? cat.name_ar : cat.name_en;
}
