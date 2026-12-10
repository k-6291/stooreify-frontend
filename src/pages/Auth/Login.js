// frontend/src/pages/Auth/Login.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

// أيقونات SVG مدمجة لتجنب تثبيت مكتبات إضافية
const IconMail = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
);
const IconLock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);
const IconEye = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);
const IconEyeOff = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
);

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'بيانات الدخول غير صحيحة');
      }

      sessionStorage.setItem('token', data.token);
      sessionStorage.setItem('userData', JSON.stringify(data.user));

      // توجيه حسب الدور
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else if (data.user.role === 'employee') {
        if (data.user.team === 'office') navigate('/office');
        else if (data.user.team === 'warehouse') navigate(data.user.isManager ? '/warehouse-manager' : '/warehouse');
        else if (data.user.team === 'packaging') navigate('/packaging');
        else if (data.user.team === 'confirmation') navigate('/confirmation');
        else if (data.user.team === 'support') navigate('/support');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-background-shapes"></div>
      
      <div className="login-card fade-in-up">
        <div className="login-header">
          <Link to="/" className="brand-logo">Stooreify</Link>
          <h2>مرحباً بعودتك!</h2>
          <p className="subtitle">سجل دخولك للمتابعة إلى لوحة التحكم</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          {error && (
            <div className="error-alert">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              <span>{error}</span>
            </div>
          )}

          <div className="form-group">
            <label>البريد الإلكتروني أو رقم الهاتف</label>
            <div className="input-wrapper">
              <span className="input-icon"><IconMail /></span>
              <input
                type="text"
                placeholder="example@email.com أو 05XXXXXXXX"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>كلمة المرور</label>
            <div className="input-wrapper">
              <span className="input-icon"><IconLock /></span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="أدخل كلمة السر"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button" 
                className="toggle-password" 
                onClick={() => setShowPassword(!showPassword)}
                aria-label="إظهار/إخفاء كلمة المرور"
              >
                {showPassword ? <IconEyeOff /> : <IconEye />}
              </button>
            </div>
          </div>

          <div className="form-actions">
            <Link to="/forgot-password" className="forgot-link">نسيت كلمة المرور؟</Link>
          </div>

          <button 
            type="submit"
            className="login-button"
            disabled={!identifier || !password || isLoading}
          >
            {isLoading ? (
              <span className="loading-spinner">جارٍ تسجيل الدخول...</span>
            ) : (
              'تسجيل الدخول'
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>ليس لديك حساب؟ <Link to="/signup" className="signup-link">إنشاء حساب جديد</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
