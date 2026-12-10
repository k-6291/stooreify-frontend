import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

// مكونات أيقونات SVG احترافية
const IconUser = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const IconMail = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const IconMessage = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;
const IconMapPin = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const IconPhone = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const IconFacebook = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const IconInstagram = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const IconLinkedin = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

const LandingPage = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { title: 'التخزين', desc: 'مساحات تخزين آمنة ومجهزة بأحدث التقنيات لحماية منتجاتك.', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80' },
    { title: 'التغليف', desc: 'خدمات تغليف احترافية تضمن وصول منتجاتك بحالة ممتازة.', img: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=600&q=80' },
    { title: 'التوصيل', desc: 'شبكة توصيل واسعة وسريعة تغطي جميع أنحاء البلاد.', img: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=600&q=80' },
    { title: 'لوحة تحكم التاجر', desc: 'منصة سهلة الاستخدام تتيح لك إدارة طلباتك ومخزونك.', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80' },
    { title: 'الالتقاط', desc: 'خدمة الالتقاط من موقعك لتسهيل عملية الشحن وتوفير الوقت.', img: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=600&q=80' },
    { title: 'الدفع عند الاستلام', desc: 'نظام دفع آمن يضمن لك تحصيل مستحقاتك بسرعة وموثوقية.', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80' },
    { title: 'الإرجاع', desc: 'إدارة عملية إرجاع المنتجات بسلاسة وشفافية تامة.', img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=80' },
    { title: 'تأكيد الطلبات', desc: 'نظام تأكيد آلي يضمن دقة المعلومات وسرعة المعالجة.', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <div className="landing-page" dir="rtl">
      {/* Header: شفاف تماماً في البداية، وزجاجي داكن عند التمرير */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar">
          <button className="menu-toggle" onClick={() => setIsMenuOpen(true)} aria-label="فتح القائمة">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          
          <a href="#home" className="logo">Stooreify</a>
          
          <nav className="nav-links">
            <a href="#home">الرئيسية</a>
            <a href="#about">عنّا</a>
            <a href="#services">خدماتنا</a>
            <a href="#pricing">التسعير</a>
            <a href="/return" className="nav-link-return">الإرجاع</a> {/* تم الإصلاح هنا */}
            <a href="#contact">تواصل معنا</a>
          </nav>

          <div className="auth-buttons">
            <button className="btn btn-outline" onClick={() => navigate('/login')}>تسجيل الدخول</button>
            <button className="btn btn-primary" onClick={() => navigate('/signup')}>إنشاء حساب</button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay & Drawer */}
      {isMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setIsMenuOpen(false)}>
          <div className="mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <span className="logo">Stooreify</span>
              <button className="close-menu-btn" onClick={() => setIsMenuOpen(false)} aria-label="إغلاق القائمة">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <nav className="mobile-nav-links">
              <a href="#home" onClick={() => setIsMenuOpen(false)}>الرئيسية</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>عنّا</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)}>خدماتنا</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)}>التسعير</a>
              <a href="/return" onClick={() => setIsMenuOpen(false)}>الإرجاع</a> {/* تم الإصلاح هنا أيضاً */}
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>تواصل معنا</a>
              <div className="mobile-auth-buttons">
                <button className="btn btn-outline full-width" onClick={() => { setIsMenuOpen(false); navigate('/login'); }}>تسجيل الدخول</button>
                <button className="btn btn-primary full-width" onClick={() => { setIsMenuOpen(false); navigate('/signup'); }}>إنشاء حساب</button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Hero Section (Full Screen) */}
      <section id="home" className="hero">
        <div className="container hero-content fade-up">
          <h1>
            We make it: 
            <span className="typewriter-wrapper">
              <span className="word-animate">Easy</span>
              <span className="word-animate">Faster</span>
              <span className="word-animate">Bigger</span>
              <span className="word-animate">Stooreify</span>
            </span>
          </h1>
          <p>نقدم حلولاً لوجستية متكاملة تعمل على تحويل تجربة التجارة الإلكترونية. ركّز على نمو عملك، ونحن نهتم بالتخزين والتوصيل.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/signup')}>ابدأ رحلتك الآن</button>
            <button className="btn btn-outline btn-lg light-outline" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>كيف نعمل؟</button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container about-container fade-up">
          <div className="image-box">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" alt="مستودع Stooreify" />
          </div>
          <div className="text-box">
            <h2>من هي Stooreify؟</h2>
            <p>Stooreify ليست مجرد شركة لوجستية عادية، بل هي رؤية جديدة تهدف إلى إحداث ثورة في عالم التجارة الإلكترونية في الجزائر والعالم العربي. نحن نؤمن بأن تجربة التوصيل هي جزء أساسي من رحلة العميل.</p>
            <p>نمتلك شبكة من المخازن الذكية المنتشرة في مواقع استراتيجية، بالإضافة إلى حلول التوصيل إلى المنازل، مما يضمن وصول منتجاتك إلى عملائك في أسرع وقت ممكن وبأعلى معايير الجودة.</p>
            
            <div className="stats-section">
              <h3 className="stats-title">نهدف إلى</h3>
              <div className="stats-bar">
                <div className="stat-item">
                  <span className="stat-number">+500</span>
                  <span className="stat-label">تاجر نشط</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">+10K</span>
                  <span className="stat-label">طلب شهري</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">58</span>
                  <span className="stat-label">ولاية مغطاة</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-title fade-up">
            <h2>تعرف على خدمات Stooreify</h2>
            <p>حلول متكاملة مصممة خصيصاً لنمو عملك</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="service-img-wrapper">
                  <img src={service.img} alt={service.title} className="service-img" loading="lazy" />
                </div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="container">
          <div className="section-title fade-up">
            <h2>باقات التسعير</h2>
            <p>اختر الخطة التي تناسب حجم عملك</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card fade-up">
              <div className="pricing-header">
                <div className="pricing-name">الباقة الأساسية</div>
                <div className="pricing-price">1000 <span className="pricing-period">دج/شهر</span></div>
              </div>
              <ul className="pricing-features">
                <li>التخزين والتغليف الأساسي</li>
                <li>التوصيل لجميع الولايات</li>
                <li>لوحة تحكم التاجر</li>
                <li>الدفع عند الاستلام</li>
                <li>دعم فني عبر البريد</li>
              </ul>
              <div className="pricing-cta">
                <button className="btn btn-outline full-width-btn" onClick={() => navigate('/signup')}>اختر الباقة</button>
              </div>
            </div>

            <div className="pricing-card featured fade-up">
              <div className="popular-badge">الأكثر طلباً</div>
              <div className="pricing-header">
                <div className="pricing-name">باقة البرو</div>
                <div className="pricing-price">2000 <span className="pricing-period">دج/شهر</span></div>
              </div>
              <ul className="pricing-features">
                <li>جميع خدمات الباقة الأساسية</li>
                <li>تغليف خاص ومميز</li>
                <li>ربط تلقائي مع متجرك</li>
                <li>تحليل بيانات متطور</li>
                <li>تتبع متقدم للطلبات</li>
                <li>دعم فني ذو أولوية 24/7</li>
              </ul>
              <div className="pricing-cta">
                <button className="btn btn-primary full-width-btn" onClick={() => navigate('/signup')}>اختر الباقة</button>
              </div>
            </div>

            <div className="pricing-card fade-up">
              <div className="pricing-header">
                <div className="pricing-name">باقة الشركات</div>
                <div className="pricing-price">سعر خاص</div>
              </div>
              <ul className="pricing-features">
                <li>حلول لوجستية مخصصة</li>
                <li>اتفاقيات تخزين طويلة الأجل</li>
                <li>مدير حساب مخصص</li>
                <li>تقارير أداء مفصلة أسبوعياً</li>
                <li>خصومات على أحجام الشحن الكبيرة</li>
              </ul>
              <div className="pricing-cta">
                <button className="btn btn-outline full-width-btn" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>اتصل بنا</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-title fade-up">
            <h2>تواصل معنا</h2>
            <p>فريقنا جاهز للإجابة على جميع استفساراتك</p>
          </div>
          <form className="contact-form fade-up" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group icon-input">
              <span className="input-icon"><IconUser /></span>
              <input type="text" className="form-control" placeholder="الاسم الكامل" required />
            </div>
            <div className="form-group icon-input">
              <span className="input-icon"><IconMail /></span>
              <input type="email" className="form-control" placeholder="البريد الإلكتروني" required />
            </div>
            <div className="form-group icon-input full-width">
              <span className="input-icon"><IconMessage /></span>
              <textarea className="form-control" placeholder="رسالتك..." rows="5" required></textarea>
            </div>
            <div className="form-group full-width">
              <button type="submit" className="btn btn-primary btn-lg full-width-btn">إرسال الرسالة</button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>Stooreify</h3>
              <p>ثورة في عالم اللوجستيك والتجارة الإلكترونية. نقدم حلولاً متكاملة تساعد التجار على النمو وتطوير أعمالهم بكل ثقة.</p>
              <div className="social-links">
                <a href="#" aria-label="Facebook"><IconFacebook /></a>
                <a href="#" aria-label="Instagram"><IconInstagram /></a>
                <a href="#" aria-label="LinkedIn"><IconLinkedin /></a>
              </div>
            </div>
            <div className="footer-column">
              <h3>روابط سريعة</h3>
              <ul className="footer-links">
                <li><a href="#home">الرئيسية</a></li>
                <li><a href="#services">خدماتنا</a></li>
                <li><a href="#about">عنّا</a></li>
                <li><a href="#pricing">التسعير</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>معلومات الاتصال</h3>
              <ul className="footer-links">
                <li><span className="footer-icon"><IconMapPin /></span> الجزائر، الجزائر العاصمة</li>
                <li><span className="footer-icon"><IconMail /></span> contact@stooreify.com</li>
                <li><span className="footer-icon"><IconPhone /></span> +213 555 123 456</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Stooreify. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
