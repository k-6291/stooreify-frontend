import React, { useState, useEffect } from 'react';
import './Support.css';
import { useAuth } from '../../context/AuthContext';

// --- أيقونات SVG بصرية ---
const IconActivation = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>;
const IconReturn = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 14 4 9 9 4"></polyline><path d="M20 20v-7a4 4 0 0 0-4-4H4"></path></svg>;
const IconTruck = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>;
const IconSearch = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconCalendar = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
const IconCheck = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconSun = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconChevronLeft = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;

const STATUS_LABELS = {
  delivered: 'تم التسليم',
  not_delivered: 'لم يُستلم',
  in_office: 'في المكتب',
  extended: 'تم التمديد',
  returned: 'مُرجع'
};

const Support = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('طلبات التفعيل');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [activationRequests, setActivationRequests] = useState([]);
  const [returnRequests, setReturnRequests] = useState([]);
  const [trackingOrders, setTrackingOrders] = useState([]);
  const [selectedDay, setSelectedDay] = useState(1);

  // حالات بصرية للواجهة
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => sessionStorage.getItem('supportSidebarCollapsed') === 'true');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleSidebar = () => {
    const next = !isSidebarCollapsed;
    setIsSidebarCollapsed(next);
    sessionStorage.setItem('supportSidebarCollapsed', String(next));
  };

  // جلب طلبات التفعيل
  const fetchActivationRequests = async () => {
    if (!user?.token) return;
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/support/activation-requests`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (!response.ok) throw new Error('فشل في جلب طلبات التفعيل');
      const data = await response.json();
      setActivationRequests(data.requests || []);
    } catch (error) {
      console.error('خطأ في جلب طلبات التفعيل:', error.message);
      alert('حدث خطأ أثناء جلب طلبات التفعيل.');
    }
  };

  // جلب طلبات الإرجاع
  const fetchReturnRequests = async () => {
    if (!user?.token) return;
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/support/return-requests`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (!response.ok) throw new Error('فشل في جلب طلبات الإرجاع');
      const data = await response.json();
      setReturnRequests(data.requests || []);
    } catch (error) {
      console.error('خطأ في جلب طلبات الإرجاع:', error.message);
      alert('حدث خطأ أثناء جلب طلبات الإرجاع.');
    }
  };

  // جلب طلبات التتبع حسب اليوم
  const fetchTrackingOrders = async (day) => {
    if (!user?.token) return;
    try {
      const response = await fetch(`http://localhost:5000/api/support/tracking-orders/${day}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (!response.ok) throw new Error('فشل في جلب طلبات التتبع');
      const data = await response.json();
      setTrackingOrders(data.orders || []);
    } catch (error) {
      console.error('خطأ في جلب طلبات التتبع:', error.message);
      alert('حدث خطأ أثناء جلب طلبات التتبع.');
    }
  };

  useEffect(() => {
    if (user?.token) {
      if (activeTab === 'طلبات التفعيل') {
        fetchActivationRequests();
      } else if (activeTab === 'طلبات الإرجاع') {
        fetchReturnRequests();
      } else if (activeTab === 'تتبع التوصيل') {
        fetchTrackingOrders(selectedDay);
      }
    }
  }, [user, activeTab, selectedDay]);

  // تفعيل حساب تاجر
  const handleActivateAccount = async (accountId) => {
    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/support/activate/${accountId}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) throw new Error('فشل في تفعيل الحساب');

      setSuccessMessage('تم تفعيل الحساب بنجاح.');
      setShowSuccessMessage(true);

      fetchActivationRequests();

      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    } catch (error) {
      console.error('خطأ في تفعيل الحساب:', error.message);
      alert('فشل في تفعيل الحساب.');
    }
  };

  // حذف حساب تاجر
  const handleDeleteAccount = async (accountId) => {
    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    if (!window.confirm('هل أنت متأكد أنك تريد حذف هذا الحساب؟')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/support/delete/${accountId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) throw new Error('فشل في حذف الحساب');

      setSuccessMessage('تم حذف الحساب بنجاح.');
      setShowSuccessMessage(true);

      fetchActivationRequests();

      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    } catch (error) {
      console.error('خطأ في حذف الحساب:', error.message);
      alert('فشل في حذف الحساب.');
    }
  };

  // قبول طلب إرجاع
  const handleApproveReturn = async (orderId) => {
    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    if (!window.confirm('هل أنت متأكد من قبول طلب الإرجاع؟')) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/support/approve-return`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ orderId })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'فشل في قبول الإرجاع');
      }

      const data = await response.json();
      setSuccessMessage(data.message);
      setShowSuccessMessage(true);

      fetchReturnRequests();

      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    } catch (error) {
      console.error('خطأ في قبول الإرجاع:', error.message);
      alert('فشل في قبول الإرجاع: ' + error.message);
    }
  };

  // رفض طلب إرجاع
  const handleRejectReturn = async (orderId) => {
    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    if (!window.confirm('هل أنت متأكد من رفض طلب الإرجاع؟')) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/support/reject-return`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ orderId })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'فشل في رفض الإرجاع');
      }

      const data = await response.json();
      setSuccessMessage(data.message);
      setShowSuccessMessage(true);

      fetchReturnRequests();

      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    } catch (error) {
      console.error('خطأ في رفض الإرجاع:', error.message);
      alert('فشل في رفض الإرجاع: ' + error.message);
    }
  };

  // تحديث حالة التتبع
  const handleUpdateTrackingStatus = async (orderId, newStatus) => {
    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    const notes = prompt('أضف ملاحظة (اختياري):');

    try {
      const response = await fetch(`http://localhost:5000/api/support/update-tracking-status/${orderId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          day: selectedDay,
          status: newStatus,
          notes: notes || null
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'فشل في تحديث الحالة');
      }

      const data = await response.json();
      setSuccessMessage(data.message);
      setShowSuccessMessage(true);

      fetchTrackingOrders(selectedDay);

      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    } catch (error) {
      console.error('خطأ في تحديث الحالة:', error.message);
      alert('فشل في تحديث الحالة: ' + error.message);
    }
  };

  const menuItems = [
    { id: 'طلبات التفعيل', icon: <IconActivation />, label: 'طلبات التفعيل', count: activationRequests.length },
    { id: 'طلبات الإرجاع', icon: <IconReturn />, label: 'طلبات الإرجاع', count: returnRequests.length },
    { id: 'تتبع التوصيل', icon: <IconTruck />, label: 'تتبع التوصيل', count: trackingOrders.length }
  ];

  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    setSearchTerm('');
    if (window.innerWidth <= 768) setIsMobileMenuOpen(false);
  };

  // تصفية القوائم حسب البحث
  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredActivationRequests = !normalizedQuery
    ? activationRequests
    : activationRequests.filter((req) =>
        [req.id, req.merchantName, req.storeName, req.phone, req.email]
          .some((val) => String(val ?? '').toLowerCase().includes(normalizedQuery))
      );

  const filteredReturnRequests = !normalizedQuery
    ? returnRequests
    : returnRequests.filter((req) =>
        [req.orderId, req.productName, req.buyerName, req.returnReason]
          .some((val) => String(val ?? '').toLowerCase().includes(normalizedQuery))
      );

  const filteredTrackingOrders = !normalizedQuery
    ? trackingOrders
    : trackingOrders.filter((order) =>
        [order.orderId, order.storeName, order.buyerName, order.buyerPhone, order.lastStatus]
          .some((val) => String(val ?? '').toLowerCase().includes(normalizedQuery))
      );

  return (
    <div className={`support-page ${darkMode ? 'dark-mode' : ''} ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      {/* الهيدر العلوي */}
      <header className="support-header">
        <div className="header-right">
          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="فتح القائمة">
            <IconMenu />
          </button>
          <span className="header-badge">لوحة فريق الدعم</span>
        </div>

        <div className="user-info">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="تبديل المظهر">
            {darkMode ? <IconSun /> : <IconMoon />}
          </button>
          <div className="user-badge">
            <span>{user?.name} {user?.last_name}</span>
            <span className="user-team-tag">فريق الدعم</span>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />}

      {/* القائمة الجانبية */}
      <aside className="support-sidebar">
        <div className="sidebar-header">
          {!isSidebarCollapsed && <div className="logo">Stooreify</div>}
          <button
            className="sidebar-toggle-btn"
            onClick={toggleSidebar}
            title={isSidebarCollapsed ? 'توسيع القائمة' : 'طي القائمة'}
          >
            {isSidebarCollapsed ? <IconChevronLeft /> : <IconChevronRight />}
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => handleTabSelect(item.id)}
                  title={isSidebarCollapsed ? item.label : ''}
                >
                  <span className="nav-item-main">
                    <span className="nav-icon">{item.icon}</span>
                    {!isSidebarCollapsed && <span className="nav-text">{item.label}</span>}
                  </span>
                  {!isSidebarCollapsed && <span className="nav-count">{item.count}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="support-main-content">
        {/* تبويب: طلبات التفعيل */}
        {activeTab === 'طلبات التفعيل' && (
          <div className="section">
            <div className="section-header">
              <div>
                <h2>طلبات التفعيل</h2>
                <p className="section-subtitle">مراجعة حسابات التجار الجديدة وتفعيلها أو حذفها</p>
              </div>
              <div className="header-controls">
                <div className="search-box">
                  <IconSearch />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="بحث بالاسم، المتجر، الهاتف..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="count-pill">
                  الإجمالي: <span>{filteredActivationRequests.length}</span>
                </div>
              </div>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>الاسم</th>
                    <th>اسم المتجر</th>
                    <th>الهاتف</th>
                    <th>البريد الإلكتروني</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredActivationRequests.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="no-data">لا توجد طلبات تفعيل</td>
                    </tr>
                  ) : (
                    filteredActivationRequests.map((req) => (
                      <tr key={req.id}>
                        <td><span className="id-badge">#{req.id}</span></td>
                        <td><strong>{req.merchantName}</strong></td>
                        <td><span className="store-pill">{req.storeName}</span></td>
                        <td><span className="phone-text">{req.phone}</span></td>
                        <td>{req.email}</td>
                        <td>
                          <div className="actions-group">
                            <button className="action-btn approve" onClick={() => handleActivateAccount(req.id)}>
                              <IconCheck />
                              <span>تفعيل</span>
                            </button>
                            <button className="action-btn reject" onClick={() => handleDeleteAccount(req.id)}>
                              حذف
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* تبويب: طلبات الإرجاع */}
        {activeTab === 'طلبات الإرجاع' && (
          <div className="section">
            <div className="section-header">
              <div>
                <h2>طلبات الإرجاع</h2>
                <p className="section-subtitle">معالجة طلبات إرجاع المنتجات واتخاذ القرار المناسب</p>
              </div>
              <div className="header-controls">
                <div className="search-box">
                  <IconSearch />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="بحث برقم الطلب، المنتج، المشتري..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="count-pill">
                  الإجمالي: <span>{filteredReturnRequests.length}</span>
                </div>
              </div>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>ID الطلب</th>
                    <th>اسم المنتج</th>
                    <th>الكمية</th>
                    <th>اسم المشتري</th>
                    <th>السبب</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReturnRequests.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="no-data">لا توجد طلبات إرجاع</td>
                    </tr>
                  ) : (
                    filteredReturnRequests.map((req) => (
                      <tr key={req.orderId}>
                        <td><span className="id-badge">#{req.orderId}</span></td>
                        <td><strong>{req.productName}</strong></td>
                        <td><span className="qty-badge">{req.quantity}</span></td>
                        <td>{req.buyerName}</td>
                        <td className="reason-cell">{req.returnReason || 'غير محدد'}</td>
                        <td>
                          <div className="actions-group">
                            <button className="action-btn approve" onClick={() => handleApproveReturn(req.orderId)}>
                              <IconCheck />
                              <span>قبول</span>
                            </button>
                            <button className="action-btn reject" onClick={() => handleRejectReturn(req.orderId)}>
                              رفض
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* تبويب: تتبع التوصيل */}
        {activeTab === 'تتبع التوصيل' && (
          <div className="section">
            <div className="section-header">
              <div>
                <h2>تتبع التوصيل — اليوم {selectedDay}</h2>
                <p className="section-subtitle">متابعة حالة تسليم الطرود وتحديثها يومياً</p>
              </div>
              <div className="header-controls">
                <div className="search-box">
                  <IconSearch />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="بحث برقم الطلب، المتجر، المشتري..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="count-pill">
                  الطلبات: <span>{filteredTrackingOrders.length}</span>
                </div>
              </div>
            </div>

            <div className="tracking-toolbar">
              <div className="day-selector">
                {[1, 2, 3].map((day) => (
                  <button
                    key={day}
                    className={`day-btn ${selectedDay === day ? 'active' : ''}`}
                    onClick={() => setSelectedDay(day)}
                  >
                    <IconCalendar />
                    <span>اليوم {day}</span>
                  </button>
                ))}
              </div>
              <div className="day-hint">
                {selectedDay === 3
                  ? 'اليوم الثالث: يمكنك تمديد مهلة التوصيل أو تسجيل الطلب كمُرجع'
                  : 'حدّث حالة الطرد بناءً على تواصل شركة التوصيل والمشتري'}
              </div>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>ID الطلب</th>
                    <th>اسم المتجر</th>
                    <th>اسم المشتري</th>
                    <th>الهاتف</th>
                    <th>الحالة الحالية</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTrackingOrders.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="no-data">لا توجد طلبات اليوم</td>
                    </tr>
                  ) : (
                    filteredTrackingOrders.map((order) => (
                      <tr key={order.orderId}>
                        <td><span className="id-badge">#{order.orderId}</span></td>
                        <td><span className="store-pill">{order.storeName}</span></td>
                        <td><strong>{order.buyerName}</strong></td>
                        <td><span className="phone-text">{order.buyerPhone}</span></td>
                        <td>
                          <div className="status-cell-wrap">
                            <span className={`status-badge ${order.lastStatus || ''}`}>
                              {STATUS_LABELS[order.lastStatus] || order.lastStatus || 'لم تُحدث'}
                            </span>
                            {order.isUpdatedToday && (
                              <span className="today-tag">مُحدّث اليوم</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="actions-group">
                            {selectedDay === 3 ? (
                              <>
                                <button
                                  className="action-btn extended"
                                  onClick={() => handleUpdateTrackingStatus(order.orderId, 'extended')}
                                >
                                  تمديد
                                </button>
                                <button
                                  className="action-btn return"
                                  onClick={() => handleUpdateTrackingStatus(order.orderId, 'returned')}
                                >
                                  إرجاع
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  className="action-btn delivered"
                                  onClick={() => handleUpdateTrackingStatus(order.orderId, 'delivered')}
                                >
                                  تم التسليم
                                </button>
                                <button
                                  className="action-btn not-delivered"
                                  onClick={() => handleUpdateTrackingStatus(order.orderId, 'not_delivered')}
                                >
                                  لم يُستلم
                                </button>
                                <button
                                  className="action-btn in-office"
                                  onClick={() => handleUpdateTrackingStatus(order.orderId, 'in_office')}
                                >
                                  في المكتب
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* رسالة النجاح */}
      {showSuccessMessage && (
        <div className="success-message">
          <IconCheck />
          <span>{successMessage}</span>
        </div>
      )}
    </div>
  );
};

export default Support;
