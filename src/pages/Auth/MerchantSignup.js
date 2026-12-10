// frontend/src/pages/Auth/MerchantSignup.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './MerchantSignup.css';

// أيقونات SVG مدمجة
const IconUser = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const IconPhone = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const IconMail = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const IconLock = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>;
const IconEye = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>;
const IconEyeOff = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>;
const IconStore = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const IconMapPin = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const IconCheck = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;

const MerchantSignup = () => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', lastName: '', phone: '', email: '', password: '', confirmPassword: '',
    storeName: '', wilaya: '', subscriptionType: 'basic', privacy: false, terms: false
  });
  const [errors, setErrors] = useState({});

  const wilayas = [
    "اختر ولاية", "أدرار", "الشلف", "الأغواط", "أم البواقي", "باتنة", "بجاية", "بسكرة", "بشار", "البليدة", 
    "البويرة", "تمنراست", "تبسة", "تلمسان", "تيارت", "تيزي وزو", "الجزائر", "الجلفة", "جيجل", "سطيف", 
    "سعيدة", "سكيكدة", "سيدي بلعباس", "عنابة", "قالمة", "قسنطينة", "المدية", "مستغانم", "المسيلة", 
    "معسكر", "ورقلة", "وهران", "البيض", "إليزي", "برج بوعريريج", "بومرداس", "الطارف", "تندوف", 
    "تيسمسيلت", "الوادي", "خنشلة", "سوق أهراس", "تيبازة", "ميلة", "عين الدفلى", "النعامة", 
    "عين تموشنت", "غرداية", "غليزان", "تيميمون", "برج باجي مختار", "أولاد جلال", "بني عباس", 
    "عين صالح", "عين قزام", "تقرت", "جانت", "المغير", "المنيعة"
  ];

  const subscriptionTypes = [
    { value: 'basic', label: 'أساسي', desc: 'مثالي للبداية' },
    { value: 'pro', label: 'برو', desc: 'الأكثر طلباً' },
    { value: 'premium', label: 'خاص', desc: 'للشركات الكبيرة' }
  ];

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'الاسم مطلوب';
    if (!formData.lastName.trim()) newErrors.lastName = 'اللقب مطلوب';
    if (!formData.phone) newErrors.phone = 'رقم الهاتف مطلوب';
    else if (!/^0[567]\d{8}$/.test(formData.phone)) newErrors.phone = 'يجب أن يبدأ بـ 05، 06، أو 07 (10 أرقام)';
    
    if (!formData.email) newErrors.email = 'الإيميل مطلوب';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'صيغة الإيميل غير صحيحة';
    
    if (!formData.password) newErrors.password = 'كلمة السر مطلوبة';
    else if (formData.password.length < 6) newErrors.password = 'يجب أن تكون 6 أحرف على الأقل';
    
    if (!formData.confirmPassword) newErrors.confirmPassword = 'تأكيد كلمة السر مطلوب';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'كلمتا السر غير متطابقتين';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.storeName.trim()) newErrors.storeName = 'اسم المتجر مطلوب';
    if (!formData.wilaya || formData.wilaya === 'اختر ولاية') newErrors.wilaya = 'الرجاء اختيار الولاية';
    if (!formData.privacy) newErrors.privacy = 'يجب الموافقة على سياسة الخصوصية';
    if (!formData.terms) newErrors.terms = 'يجب الموافقة على شروط الاستخدام';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;
    setIsLoading(true);
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name, lastName: formData.lastName, phone: formData.phone,
          email: formData.email, password: formData.password, storeName: formData.storeName,
          wilaya: formData.wilaya, subscriptionType: formData.subscriptionType
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'فشل في إنشاء الحساب');
      setIsSubmitted(true);
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="signup-page">
        <div className="signup-card fade-in-up success-card">
          <div className="success-icon"><IconCheck /></div>
          <h2>تم إرسال طلبك بنجاح!</h2>
          <p>سيتواصل معك فريق الدعم خلال 24 ساعة لتفعيل حسابك والبدء في استخدام خدمات Stooreify.</p>
          <Link to="/login" className="btn-primary full-width-btn">الذهاب لتسجيل الدخول</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="signup-page">
      <div className="signup-background-shapes"></div>
      <div className="signup-card fade-in-up">
        <div className="signup-header">
          <Link to="/" className="brand-logo">Stooreify</Link>
          <h2>إنشاء حساب تاجر جديد</h2>
          <div className="progress-indicator">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>
              <span className="step-number">1</span>
              <span className="step-label">المعلومات الشخصية</span>
            </div>
            <div className="divider"></div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <span className="step-number">2</span>
              <span className="step-label">معلومات المتجر</span>
            </div>
          </div>
        </div>

        {errors.submit && (
          <div className="error-alert">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            <span>{errors.submit}</span>
          </div>
        )}

        {step === 1 && (
          <div className="signup-form fade-in">
            <div className="form-row">
              <div className="form-group">
                <label>الاسم</label>
                <div className="input-wrapper">
                  <span className="input-icon"><IconUser /></span>
                  <input type="text" name="name" placeholder="الاسم" value={formData.name} onChange={handleInputChange} className={errors.name ? 'error' : ''} />
                </div>
                {errors.name && <div className="error-message">{errors.name}</div>}
              </div>
              <div className="form-group">
                <label>اللقب</label>
                <div className="input-wrapper">
                  <span className="input-icon"><IconUser /></span>
                  <input type="text" name="lastName" placeholder="اللقب" value={formData.lastName} onChange={handleInputChange} className={errors.lastName ? 'error' : ''} />
                </div>
                {errors.lastName && <div className="error-message">{errors.lastName}</div>}
              </div>
            </div>

            <div className="form-group">
              <label>رقم الهاتف</label>
              <div className="input-wrapper">
                <span className="input-icon"><IconPhone /></span>
                <input type="tel" name="phone" placeholder="05XXXXXXXX" value={formData.phone} onChange={handleInputChange} className={errors.phone ? 'error' : ''} />
              </div>
              {errors.phone && <div className="error-message">{errors.phone}</div>}
            </div>

            <div className="form-group">
              <label>البريد الإلكتروني</label>
              <div className="input-wrapper">
                <span className="input-icon"><IconMail /></span>
                <input type="email" name="email" placeholder="example@email.com" value={formData.email} onChange={handleInputChange} className={errors.email ? 'error' : ''} />
              </div>
              {errors.email && <div className="error-message">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label>كلمة المرور</label>
              <div className="input-wrapper">
                <span className="input-icon"><IconLock /></span>
                <input type={showPassword ? "text" : "password"} name="password" placeholder="6 أحرف على الأقل" value={formData.password} onChange={handleInputChange} className={errors.password ? 'error' : ''} />
                <button type="button" className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <IconEyeOff /> : <IconEye />}
                </button>
              </div>
              {errors.password && <div className="error-message">{errors.password}</div>}
            </div>

            <div className="form-group">
              <label>تأكيد كلمة المرور</label>
              <div className="input-wrapper">
                <span className="input-icon"><IconLock /></span>
                <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" placeholder="أعد إدخال كلمة السر" value={formData.confirmPassword} onChange={handleInputChange} className={errors.confirmPassword ? 'error' : ''} />
                <button type="button" className="toggle-password" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <IconEyeOff /> : <IconEye />}
                </button>
              </div>
              {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
            </div>

            <button className="btn-primary full-width-btn" onClick={handleNext}>التالي</button>
          </div>
        )}

        {step === 2 && (
          <div className="signup-form fade-in">
            <div className="form-group">
              <label>اسم المتجر</label>
              <div className="input-wrapper">
                <span className="input-icon"><IconStore /></span>
                <input type="text" name="storeName" placeholder="اسم متجرك" value={formData.storeName} onChange={handleInputChange} className={errors.storeName ? 'error' : ''} />
              </div>
              {errors.storeName && <div className="error-message">{errors.storeName}</div>}
            </div>

            <div className="form-group">
              <label>الولاية</label>
              <div className="input-wrapper select-wrapper">
                <span className="input-icon"><IconMapPin /></span>
                <select name="wilaya" value={formData.wilaya} onChange={handleInputChange} className={errors.wilaya ? 'error' : ''}>
                  {wilayas.map((wilaya, index) => (
                    <option key={index} value={wilaya === 'اختر ولاية' ? '' : wilaya}>{wilaya}</option>
                  ))}
                </select>
              </div>
              {errors.wilaya && <div className="error-message">{errors.wilaya}</div>}
            </div>

            <div className="form-group">
              <label>نوع الاشتراك</label>
              <div className="subscription-cards">
                {subscriptionTypes.map((type) => (
                  <label key={type.value} className={`subscription-card ${formData.subscriptionType === type.value ? 'selected' : ''}`}>
                    <input type="radio" name="subscriptionType" value={type.value} checked={formData.subscriptionType === type.value} onChange={handleInputChange} className="hidden-radio" />
                    <div className="card-content">
                      <span className="card-title">{type.label}</span>
                      <span className="card-desc">{type.desc}</span>
                    </div>
                    <div className="radio-check">{formData.subscriptionType === type.value && <IconCheck />}</div>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group checkbox-group">
              <label className="custom-checkbox">
                <input type="checkbox" name="privacy" checked={formData.privacy} onChange={handleInputChange} />
                <span className="checkmark"></span>
                <span>أوافق على <Link to="/privacy">سياسة الخصوصية</Link></span>
              </label>
              {errors.privacy && <div className="error-message">{errors.privacy}</div>}
            </div>

            <div className="form-group checkbox-group">
              <label className="custom-checkbox">
                <input type="checkbox" name="terms" checked={formData.terms} onChange={handleInputChange} />
                <span className="checkmark"></span>
                <span>أوافق على <Link to="/terms">شروط الاستخدام</Link></span>
              </label>
              {errors.terms && <div className="error-message">{errors.terms}</div>}
            </div>

            <div className="form-buttons">
              <button className="btn-secondary" onClick={() => setStep(1)}>السابق</button>
              <button className="btn-primary" onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? 'جارٍ الإنشاء...' : 'إتمام إنشاء الحساب'}
              </button>
            </div>
          </div>
        )}

        <div className="signup-footer">
          <p>لديك حساب بالفعل؟ <Link to="/login" className="login-link">تسجيل الدخول</Link></p>
        </div>
      </div>
    </div>
  );
};

export default MerchantSignup;
