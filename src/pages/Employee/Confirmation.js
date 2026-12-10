// frontend/src/pages/Employee/Confirmation.js
import React, { useState, useEffect } from 'react';
import './Confirmation.css';
import { useAuth } from '../../context/AuthContext';

// --- أيقونات SVG بصرية ---
const IconInbox = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>;
const IconClipboardCheck = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M9 14l2 2 4-4"></path></svg>;
const IconPackage = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const IconUser = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const IconMapPin = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const IconStore = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const IconPhone = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const IconCheck = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const IconX = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const IconSearch = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconSun = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconChevronLeft = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;

const Confirmation = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('pending'); // 'pending' أو 'assigned'
  const [pendingOrders, setPendingOrders] = useState([]);
  const [assignedOrders, setAssignedOrders] = useState({ new: [], attempt1: [], attempt2: [] });
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [callDuration, setCallDuration] = useState('');
  const [remarks, setRemarks] = useState('');
  const [activeSubTab, setActiveSubTab] = useState('new'); // 'new', 'attempt1', 'attempt2'
  const [processingOrderId, setProcessingOrderId] = useState(null);

  // حالات بصرية للواجهة
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => sessionStorage.getItem('confirmationSidebarCollapsed') === 'true');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleSidebar = () => {
    const next = !isSidebarCollapsed;
    setIsSidebarCollapsed(next);
    sessionStorage.setItem('confirmationSidebarCollapsed', String(next));
  };

  // جلب الطلبات غير المستلمة
  const fetchPendingOrders = async () => {
    if (!user?.token) return;
    try {
      setLoading(true);
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/confirmation/pending`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error('فشل في جلب الطلبات');
      const data = await res.json();
      setPendingOrders(data.orders || []);
    } catch (err) {
      console.error('خطأ في جلب الطلبات غير المستلمة:', err);
      alert('فشل في جلب الطلبات غير المستلمة');
    } finally {
      setLoading(false);
    }
  };

  // جلب الطلبات المستلمة
  const fetchAssignedOrders = async () => {
    if (!user?.token) return;
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/confirmation/assigned`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error('فشل في جلب الطلبات المستلمة');
      const data = await res.json();
      setAssignedOrders(data);
    } catch (err) {
      console.error('خطأ في جلب الطلبات المستلمة:', err);
      alert('فشل في جلب الطلبات المستلمة');
    }
  };

  useEffect(() => {
    fetchPendingOrders();
    fetchAssignedOrders();
  }, [user?.token]);

  // استلام طلب
  const handleAssignOrder = async (orderId) => {
    if (!user?.token) return;
    setProcessingOrderId(orderId);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/confirmation/assign`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ orderId })
      });
      if (!res.ok) throw new Error('فشل في استلام الطلب');
      alert('تم استلام الطلب بنجاح');
      fetchPendingOrders();
      fetchAssignedOrders();
    } catch (err) {
      console.error('خطأ في استلام الطلب:', err);
      alert('فشل في استلام الطلب');
    } finally {
      setProcessingOrderId(null);
    }
  };

  // فتح مودال بدء التأكيد
  const handleStartConfirmation = (order) => {
    setSelectedOrder(order);
    setCallDuration('');
    setRemarks('');
    setShowModal(true);
  };

  // تسجيل نتيجة المحاولة
  const handleRecordAttempt = async (result) => {
    if (!user?.token || !selectedOrder) return;
    if (result === 'no_response' && !callDuration) {
      alert('الرجاء إدخال مدة المكالمة');
      return;
    }

    setProcessingOrderId(selectedOrder.id);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/confirmation/record-attempt`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          orderId: selectedOrder.id,
          result,
          callDurationMinutes: result === 'no_response' ? parseInt(callDuration) : null,
          remarks: result !== 'confirmed' ? remarks : null
        })
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${res.status}`);
      }
      const data = await res.json();
      alert(data.message);
      setShowModal(false);
      fetchAssignedOrders();
    } catch (err) {
      console.error('خطأ في تسجيل نتيجة التأكيد:', err);
      alert('فشل في تسجيل النتيجة: ' + err.message);
    } finally {
      setProcessingOrderId(null);
    }
  };

  const newCount = (assignedOrders.new || []).length;
  const attempt1Count = (assignedOrders.attempt1 || []).length;
  const attempt2Count = (assignedOrders.attempt2 || []).length;
  const totalAssignedCount = newCount + attempt1Count + attempt2Count;

  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filterOrders = (list) => {
    if (!normalizedQuery) return list;
    return list.filter((order) =>
      [order.id, order.product_name, order.buyer_name, order.buyer_last_name, order.wilaya]
        .some((val) => String(val ?? '').toLowerCase().includes(normalizedQuery))
    );
  };

  const filteredPendingOrders = filterOrders(pendingOrders);
  const filteredAssignedOrders = filterOrders(assignedOrders[activeSubTab] || []);

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    setSearchTerm('');
    if (window.innerWidth <= 768 && tab === 'pending') {
      setIsMobileMenuOpen(false);
    }
  };

  const handleSelectSubTab = (subTab) => {
    setActiveSubTab(subTab);
    setSearchTerm('');
    if (window.innerWidth <= 768) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className={`confirmation-page ${darkMode ? 'dark-mode' : ''} ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      {/* الهيدر */}
      <header className="confirmation-header">
        <div className="header-right">
          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="فتح القائمة">
            <IconMenu />
          </button>
          <h1>فريق تأكيد الطلبات</h1>
          <span className="header-badge">مركز الاتصال</span>
        </div>

        <div className="user-info">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="تبديل المظهر">
            {darkMode ? <IconSun /> : <IconMoon />}
          </button>
          <div className="user-badge">
            <span>{user?.name} {user?.last_name}</span>
            <span className="user-team-tag">فريق التأكيد</span>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />}

      {/* القائمة الجانبية */}
      <aside className="sidebar">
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
          <button
            className={activeTab === 'pending' ? 'nav-item active' : 'nav-item'}
            onClick={() => handleSelectTab('pending')}
            title={isSidebarCollapsed ? 'طلبات التأكيد' : ''}
          >
            <span className="nav-item-main">
              <span className="nav-icon"><IconInbox /></span>
              {!isSidebarCollapsed && <span className="nav-text">طلبات التأكيد</span>}
            </span>
            {!isSidebarCollapsed && <span className="nav-count">{pendingOrders.length}</span>}
          </button>

          <div className="nav-group">
            <button
              className={activeTab === 'assigned' ? 'nav-item active parent' : 'nav-item parent'}
              onClick={() => handleSelectTab('assigned')}
              title={isSidebarCollapsed ? 'مستلمة من طرفي' : ''}
            >
              <span className="nav-item-main">
                <span className="nav-icon"><IconClipboardCheck /></span>
                {!isSidebarCollapsed && <span className="nav-text">مستلمة من طرفي</span>}
              </span>
              {!isSidebarCollapsed && <span className="nav-count">{totalAssignedCount}</span>}
            </button>

            {activeTab === 'assigned' && !isSidebarCollapsed && (
              <div className="sub-nav">
                <button
                  className={`sub-nav-item ${activeSubTab === 'new' ? 'active' : ''}`}
                  onClick={() => handleSelectSubTab('new')}
                >
                  <span>جديدة</span>
                  <span className="sub-count">{newCount}</span>
                </button>
                <button
                  className={`sub-nav-item ${activeSubTab === 'attempt1' ? 'active' : ''}`}
                  onClick={() => handleSelectSubTab('attempt1')}
                >
                  <span>لم يرد (المحاولة 1)</span>
                  <span className="sub-count">{attempt1Count}</span>
                </button>
                <button
                  className={`sub-nav-item ${activeSubTab === 'attempt2' ? 'active' : ''}`}
                  onClick={() => handleSelectSubTab('attempt2')}
                >
                  <span>لم يرد (المحاولة 2)</span>
                  <span className="sub-count">{attempt2Count}</span>
                </button>
              </div>
            )}
          </div>
        </nav>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="main-content">
        {activeTab === 'pending' && (
          <div className="section">
            <div className="section-header">
              <div>
                <h2>طلبات التأكيد</h2>
                <p className="section-subtitle">الطلبات الجديدة المتاحة للاستلام والاتصال بالمشترين</p>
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
                  المتاح: <span>{filteredPendingOrders.length}</span>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="loading">جارٍ التحميل...</div>
            ) : filteredPendingOrders.length === 0 ? (
              <div className="empty-state">لا توجد طلبات تأكيد حاليًا.</div>
            ) : (
              <div className="orders-grid">
                {filteredPendingOrders.map((order) => (
                  <div key={order.id} className="order-card">
                    <div className="order-header">
                      <span className="order-id">#{order.id}</span>
                      <span className="card-stage-badge pending">بانتظار الاستلام</span>
                    </div>
                    <div className="order-body">
                      <div className="order-info">
                        <div className="info-line">
                          <span className="info-line-icon"><IconPackage /></span>
                          <div><strong>المنتج:</strong> {order.product_name}</div>
                        </div>
                        <div className="info-line">
                          <span className="info-line-icon"><IconUser /></span>
                          <div><strong>المشتري:</strong> {order.buyer_name} {order.buyer_last_name}</div>
                        </div>
                        <div className="info-line">
                          <span className="info-line-icon"><IconMapPin /></span>
                          <div><strong>الولاية:</strong> {order.wilaya}</div>
                        </div>
                      </div>
                      <button
                        className="assign-btn"
                        onClick={() => handleAssignOrder(order.id)}
                        disabled={processingOrderId === order.id}
                      >
                        {processingOrderId === order.id ? 'جارٍ الاستلام...' : 'استلام'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'assigned' && (
          <div className="section">
            <div className="section-header">
              <div>
                <h2>
                  {activeSubTab === 'new'
                    ? 'جديدة'
                    : activeSubTab === 'attempt1'
                    ? 'لم يرد (المحاولة 1)'
                    : 'لم يرد (المحاولة 2)'}
                </h2>
                <p className="section-subtitle">الطلبات المستلمة من طرفك وحالة محاولات الاتصال</p>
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
                  الطلبات: <span>{filteredAssignedOrders.length}</span>
                </div>
              </div>
            </div>

            {/* شريط تبويبات فرعية سريع */}
            <div className="subtabs-bar">
              <button
                className={`subtab-pill ${activeSubTab === 'new' ? 'active' : ''}`}
                onClick={() => handleSelectSubTab('new')}
              >
                <span>جديدة</span>
                <span className="subtab-pill-count">{newCount}</span>
              </button>
              <button
                className={`subtab-pill ${activeSubTab === 'attempt1' ? 'active' : ''}`}
                onClick={() => handleSelectSubTab('attempt1')}
              >
                <span>لم يرد (المحاولة 1)</span>
                <span className="subtab-pill-count">{attempt1Count}</span>
              </button>
              <button
                className={`subtab-pill ${activeSubTab === 'attempt2' ? 'active' : ''}`}
                onClick={() => handleSelectSubTab('attempt2')}
              >
                <span>لم يرد (المحاولة 2)</span>
                <span className="subtab-pill-count">{attempt2Count}</span>
              </button>
            </div>

            {filteredAssignedOrders.length === 0 ? (
              <div className="empty-state">
                {activeSubTab === 'new'
                  ? 'لا توجد طلبات جديدة.'
                  : activeSubTab === 'attempt1'
                  ? 'لا توجد طلبات للمحاولة الأولى.'
                  : 'لا توجد طلبات للمحاولة الثانية.'}
              </div>
            ) : (
              <div className="orders-grid">
                {filteredAssignedOrders.map((order) => (
                  <div key={order.id} className="order-card">
                    <div className="order-header">
                      <span className="order-id">#{order.id}</span>
                      <span className={`card-stage-badge ${activeSubTab}`}>
                        {activeSubTab === 'new'
                          ? 'جديدة'
                          : activeSubTab === 'attempt1'
                          ? 'المحاولة 1'
                          : 'المحاولة 2'}
                      </span>
                    </div>
                    <div className="order-body">
                      <div className="order-info">
                        <div className="info-line">
                          <span className="info-line-icon"><IconPackage /></span>
                          <div><strong>المنتج:</strong> {order.product_name}</div>
                        </div>
                        <div className="info-line">
                          <span className="info-line-icon"><IconUser /></span>
                          <div><strong>المشتري:</strong> {order.buyer_name} {order.buyer_last_name}</div>
                        </div>
                        <div className="info-line">
                          <span className="info-line-icon"><IconMapPin /></span>
                          <div><strong>الولاية:</strong> {order.wilaya}</div>
                        </div>
                      </div>
                      <button
                        className={`start-btn ${activeSubTab}`}
                        onClick={() => handleStartConfirmation(order)}
                      >
                        <IconPhone />
                        <span>
                          {activeSubTab === 'new'
                            ? 'بدء التأكيد'
                            : activeSubTab === 'attempt1'
                            ? 'إعادة المحاولة'
                            : 'المحاولة الأخيرة'}
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* مودال بدء التأكيد */}
      {showModal && selectedOrder && (
        <div className="modal-overlay">
          <div className="confirmation-modal">
            <div className="modal-header">
              <div className="modal-title-group">
                <h2>تأكيد الطلب #{selectedOrder.id}</h2>
                <span className={`card-stage-badge ${activeSubTab}`}>
                  {activeSubTab === 'new'
                    ? 'مكالمة أولى'
                    : activeSubTab === 'attempt1'
                    ? 'المحاولة 1'
                    : 'المحاولة الأخيرة'}
                </span>
              </div>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>

            <div className="modal-body">
              {/* الجانب الأيمن: معلومات المتجر والمنتج */}
              <div className="store-product-info">
                <h3>
                  <IconStore />
                  <span>معلومات المتجر والمنتج</span>
                </h3>
                <div className="detail-list">
                  <div className="detail-item">
                    <strong>اسم المتجر:</strong>
                    <span>{selectedOrder.store_name}</span>
                  </div>
                  <div className="detail-item">
                    <strong>اسم المنتج:</strong>
                    <span>{selectedOrder.product_name}</span>
                  </div>
                  <div className="detail-item">
                    <strong>نوع المنتج:</strong>
                    <span>{selectedOrder.product_type || 'غير محدد'}</span>
                  </div>
                </div>
                {selectedOrder.product_image && (
                  <div className="product-image-wrap">
                    <img
                      src={`http://localhost:5000${selectedOrder.product_image}`}
                      alt={selectedOrder.product_name}
                      className="product-image"
                    />
                  </div>
                )}
              </div>

              {/* الجانب الأيسر: معلومات الطلب */}
              <div className="buyer-order-info">
                <h3>
                  <IconUser />
                  <span>معلومات الطلب والمشتري</span>
                </h3>
                <div className="detail-list">
                  <div className="detail-item">
                    <strong>اسم المشتري:</strong>
                    <span>{selectedOrder.buyer_name} {selectedOrder.buyer_last_name}</span>
                  </div>
                  <div className="detail-item">
                    <strong>رقم الهاتف:</strong>
                    <span className="phone-highlight">{selectedOrder.buyer_phone}</span>
                  </div>
                  <div className="detail-item">
                    <strong>الولاية:</strong>
                    <span>{selectedOrder.wilaya}</span>
                  </div>
                  <div className="detail-item">
                    <strong>العنوان:</strong>
                    <span>{selectedOrder.address}</span>
                  </div>
                  <div className="detail-item">
                    <strong>مكان التوصيل:</strong>
                    <span className="location-pill">
                      {selectedOrder.delivery_location === 'office' ? 'مكتب' : 'منزل'}
                    </span>
                  </div>
                  <div className="detail-item">
                    <strong>الكمية:</strong>
                    <span>{selectedOrder.quantity}</span>
                  </div>
                </div>

                <div className="merchant-note-box">
                  <strong>ملاحظة التاجر:</strong>
                  <span>{selectedOrder.confirmation_note || 'لا توجد'}</span>
                </div>

                <div className="price-summary-card">
                  <div className="price-row">
                    <span>سعر المنتج:</span>
                    <span>{selectedOrder.product_price} دج</span>
                  </div>
                  <div className="price-row">
                    <span>سعر التوصيل:</span>
                    <span>{selectedOrder.delivery_price} دج</span>
                  </div>
                  <div className="price-row total">
                    <span>الإجمالي:</span>
                    <span>{selectedOrder.total_price} دج</span>
                  </div>
                </div>
              </div>
            </div>

            {/* إدخال مدة المكالمة وملاحظة */}
            <div className="modal-inputs">
              <div className="input-group">
                <label>مدة المكالمة (بالدقائق):</label>
                <input
                  type="number"
                  min="0"
                  value={callDuration}
                  onChange={(e) => setCallDuration(e.target.value)}
                  placeholder="مثال: 3"
                />
              </div>
              <div className="input-group">
                <label>ملاحظة للتاجر:</label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="اكتب ملاحظتك هنا..."
                />
              </div>
            </div>

            {/* أزرار النتيجة */}
            <div className="modal-actions">
              <button
                className="btn confirmed"
                onClick={() => handleRecordAttempt('confirmed')}
                disabled={processingOrderId === selectedOrder.id}
              >
                <IconCheck />
                <span>{processingOrderId === selectedOrder.id ? 'جاري التأكيد...' : 'تم التأكيد'}</span>
              </button>
              <button
                className="btn no-response"
                onClick={() => handleRecordAttempt('no_response')}
                disabled={processingOrderId === selectedOrder.id}
              >
                <IconPhone />
                <span>لم يرد</span>
              </button>
              <button
                className="btn cancelled"
                onClick={() => handleRecordAttempt('cancelled')}
                disabled={processingOrderId === selectedOrder.id}
              >
                <IconX />
                <span>تم إلغاء الطلب</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Confirmation;
