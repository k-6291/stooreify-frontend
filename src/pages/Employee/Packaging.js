// frontend/src/pages/Employee/Packaging.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import LogoutButton from '../../components/LogoutButton';
import './Packaging.css';

// --- أيقونات SVG بصرية ---
const IconPendingBox = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const IconReceivedBox = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
const IconCheck = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const IconPackageStart = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4l-9-5.19"></path><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const IconTag = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>;
const IconEnvelope = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconSun = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconChevronLeft = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;

const Packaging = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('طلبات التغليف');
  const [showProductFetchModal, setShowProductFetchModal] = useState(false);
  const [showPackagingModal, setShowPackagingModal] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState('');
  const [showDeliveryInfoModal, setShowDeliveryInfoModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deliveryInfo, setDeliveryInfo] = useState(null);
  const [boxSize, setBoxSize] = useState('');
  const [protectionType, setProtectionType] = useState('');
  const [packagingOrders, setPackagingOrders] = useState([]);
  const [receivedOrders, setReceivedOrders] = useState([]);
  // --- المتغيرات الجديدة للمرحلة الجديدة ---
  const [orderStorageDetails, setOrderStorageDetails] = useState([]); // لتخزين تفاصيل الصناديق
  const [fetchedBoxes, setFetchedBoxes] = useState({}); // لتتبع الصناديق التي تم جلبها
  const [allBoxesFetched, setAllBoxesFetched] = useState(false); // لمعرفة إذا تم جلب الجميع

  // حالات بصرية للواجهة
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => sessionStorage.getItem('packagingSidebarCollapsed') === 'true');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleSidebar = () => {
    const next = !isSidebarCollapsed;
    setIsSidebarCollapsed(next);
    sessionStorage.setItem('packagingSidebarCollapsed', String(next));
  };

  // --- الدوال الجديدة للاتصال بالباك إند ---

  // جلب طلبات التغليف من الخادم
  const fetchPackagingOrders = async () => {
    if (!user?.token) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/packaging/pending-orders`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) throw new Error('فشل في جلب طلبات التغليف');

      const data = await response.json();
      setPackagingOrders(data.orders || []);
    } catch (error) {
      console.error('خطأ في جلب طلبات التغليف:', error.message);
      alert('حدث خطأ أثناء جلب طلبات التغليف.');
    }
  };

  // جلب الطلبات المستلمة من الخادم
  const fetchReceivedOrders = async () => {
    if (!user?.token) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/packaging/received-orders`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) throw new Error('فشل في جلب الطلبات المستلمة');

      const data = await response.json();
      setReceivedOrders(data.orders || []);
    } catch (error) {
      console.error('خطأ في جلب الطلبات المستلمة:', error.message);
      alert('حدث خطأ أثناء جلب الطلبات المستلمة.');
    }
  };

  // --- دالة جديدة: جلب تفاصيل الصناديق لطلب معين ---
  const fetchOrderStorageDetails = async (orderId) => {
    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/packaging/order-storage-details/${orderId}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'فشل في جلب تفاصيل الصناديق');
      }

      const data = await response.json();
      setOrderStorageDetails(data.storageDetails || []);

      // تهيئة حالة الصناديق إلى "لم تُجلَب"
      const initialFetchedState = {};
      (data.storageDetails || []).forEach(detail => {
        initialFetchedState[detail.boxId] = false;
      });
      setFetchedBoxes(initialFetchedState);
      setAllBoxesFetched(false); // إعادة تعيين حالة "تم جلب الجميع"

    } catch (error) {
      alert('فشل في جلب تفاصيل الصناديق: ' + error.message);
    }
  };

  useEffect(() => {
    if (user?.token) {
      fetchPackagingOrders();
      fetchReceivedOrders();
    }
  }, [user, activeTab]);

  const handleReceiveOrder = async (order) => {
    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/packaging/receive-order`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ orderId: order.id })
      });

      if (!response.ok) throw new Error('فشل في تأكيد الاستلام');

      fetchPackagingOrders();
      fetchReceivedOrders();
    } catch (error) {
      alert('فشل في تأكيد الاستلام: ' + error.message);
    }
  };

  // --- تعديل الدالة: عند الضغط على "بدء التغليف" ---
  const handleStartPackaging = async (order) => {
    setSelectedOrder(order);
    // --- استدعاء الدالة الجديدة لجلب تفاصيل الصناديق ---
    await fetchOrderStorageDetails(order.id);
    setShowProductFetchModal(true); // عرض الواجهة الجديدة
  };

  // --- دالة جديدة: عند الضغط على "تم الجلب" لصندوق معين ---
  const handleFetchFromBox = async (boxId, fetchQuantity) => {
    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/packaging/fetch-from-box`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          orderId: selectedOrder.id,
          boxId: boxId,
          fetchQuantity: fetchQuantity
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'فشل في تنفيذ الجلب من الصندوق');
      }

      const data = await response.json();
      alert(data.message); // عرض رسالة النجاح

      // تحديث حالة الصندوق إلى "مُجلَب"
      setFetchedBoxes(prev => ({
        ...prev,
        [boxId]: true
      }));

      // التحقق مما إذا تم جلب جميع الصناديق
      const newFetchedState = {
        ...fetchedBoxes,
        [boxId]: true
      };
      const allFetched = orderStorageDetails.every(detail => newFetchedState[detail.boxId]);
      setAllBoxesFetched(allFetched);

    } catch (error) {
      alert('فشل في تنفيذ الجلب من الصندوق: ' + error.message);
    }
  };

  const handleCompletePackaging = async (e) => {
    e.preventDefault();

    if (!boxSize || !protectionType) {
      alert('يرجى اختيار حجم الصندوق ونوع الحماية.');
      return;
    }

    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    // التحقق من أن جميع الصناديق تم جلبها
    const allFetched = orderStorageDetails.every(detail => fetchedBoxes[detail.boxId]);
    if (!allFetched) {
      alert('يجب جلب جميع القطع من الصناديق أولاً.');
      return;
    }

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/packaging/update-status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          orderId: selectedOrder.id,
          boxSize,
          protectionType
        })
      });

      if (!response.ok) throw new Error('فشل في إتمام التغليف');

      // جلب معلومات التوصيل من الخادم
      const deliveryResponse = await fetch(`http://localhost:5000/api/packaging/delivery-info/${selectedOrder.id}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!deliveryResponse.ok) throw new Error('فشل في جلب معلومات التوصيل');

      const deliveryData = await deliveryResponse.json();
      setDeliveryInfo(deliveryData);
      setShowProductFetchModal(false);
      setShowPackagingModal(false);
      setShowDeliveryInfoModal(true);
    } catch (error) {
      alert('فشل في إتمام التغليف: ' + error.message);
    }
  };

  const handleCloseDeliveryInfo = () => {
    setShowDeliveryInfoModal(false);
    setShowSuccessMessage(`تم تجهيز الطلب ${selectedOrder.id} بنجاح.`);

    // إخفاء الرسالة بعد 3 ثوانٍ
    setTimeout(() => {
      setShowSuccessMessage('');
      fetchPackagingOrders();
      fetchReceivedOrders();
    }, 3000);
  };

  // --- دالة جديدة: إغلاق نافذة تفاصيل الصناديق ---
  const handleCloseProductFetchModal = () => {
    setShowProductFetchModal(false);
    setSelectedOrder(null);
    setOrderStorageDetails([]); // مسح التفاصيل
    setFetchedBoxes({}); // مسح حالة الصناديق
    setAllBoxesFetched(false); // إعادة تعيين الحالة
  };

  const handleTabSelect = (tab) => {
    setActiveTab(tab);
    if (window.innerWidth <= 768) setIsMobileMenuOpen(false);
  };

  const fetchedCount = orderStorageDetails.filter(d => fetchedBoxes[d.boxId]).length;

  return (
    <div className={`packaging-page ${darkMode ? 'dark-mode' : ''} ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      {/* الهيدر العلوي */}
      <header className="packaging-header">
        <div className="header-right">
          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="فتح القائمة">
            <IconMenu />
          </button>
          <span className="header-badge">لوحة عمليات التغليف</span>
        </div>

        <div className="user-info">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="تبديل المظهر">
            {darkMode ? <IconSun /> : <IconMoon />}
          </button>
          <div className="user-badge">
            <span>{user?.name} {user?.last_name}</span>
            <span className="user-team-tag">{user?.team === 'packaging' ? 'فريق التغليف' : 'غير محدد'}</span>
          </div>
          <LogoutButton />
        </div>
      </header>

      {isMobileMenuOpen && <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />}

      {/* القائمة الجانبية */}
      <aside className="packaging-sidebar">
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
            <li>
              <button
                className={`nav-item ${activeTab === 'طلبات التغليف' ? 'active' : ''}`}
                onClick={() => handleTabSelect('طلبات التغليف')}
                title={isSidebarCollapsed ? 'طلبات التغليف' : ''}
              >
                <span className="nav-item-main">
                  <span className="nav-icon"><IconPendingBox /></span>
                  {!isSidebarCollapsed && <span className="nav-text">طلبات التغليف</span>}
                </span>
                {!isSidebarCollapsed && <span className="nav-count">{packagingOrders.length}</span>}
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${activeTab === 'مستلمة من طرفي' ? 'active' : ''}`}
                onClick={() => handleTabSelect('مستلمة من طرفي')}
                title={isSidebarCollapsed ? 'مستلمة من طرفي' : ''}
              >
                <span className="nav-item-main">
                  <span className="nav-icon"><IconReceivedBox /></span>
                  {!isSidebarCollapsed && <span className="nav-text">مستلمة من طرفي</span>}
                </span>
                {!isSidebarCollapsed && <span className="nav-count">{receivedOrders.length}</span>}
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="packaging-main-content">
        {activeTab === 'طلبات التغليف' && (
          <div className="packaging-section">
            <div className="section-header">
              <div>
                <h2>طلبات التغليف</h2>
                <p className="section-subtitle">الطلبات الجاهزة للاستلام وبدء التجهيز</p>
              </div>
              <div className="count-pill">
                بانتظار الاستلام: <span>{packagingOrders.length}</span>
              </div>
            </div>

            <div className="packaging-table-container">
              <table className="packaging-table">
                <thead>
                  <tr>
                    <th>ID عملية التغليف</th>
                    <th>اسم المنتج</th>
                    <th>الكمية</th>
                    <th>فعل</th>
                  </tr>
                </thead>
                <tbody>
                  {packagingOrders.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="empty-state-cell">
                        لا توجد طلبات تغليف حاليًا.
                      </td>
                    </tr>
                  ) : (
                    packagingOrders.map((order) => (
                      <tr key={order.id}>
                        <td><span className="id-badge">#{order.id}</span></td>
                        <td><strong>{order.productName}</strong></td>
                        <td><span className="qty-badge">{order.quantity}</span></td>
                        <td>
                          <button
                            className="receive-btn"
                            onClick={() => handleReceiveOrder(order)}
                          >
                            <IconCheck />
                            <span>استلام</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'مستلمة من طرفي' && (
          <div className="received-section">
            <div className="section-header">
              <div>
                <h2>مستلمة من طرفي</h2>
                <p className="section-subtitle">الطلبات المسندة إليك لجلب القطع من المستودع وتغليفها</p>
              </div>
              <div className="count-pill">
                قيد التجهيز: <span>{receivedOrders.length}</span>
              </div>
            </div>

            <div className="received-table-container">
              <table className="received-table">
                <thead>
                  <tr>
                    <th>ID عملية التغليف</th>
                    <th>اسم المنتج</th>
                    <th>الكمية</th>
                    <th>فعل</th>
                  </tr>
                </thead>
                <tbody>
                  {receivedOrders.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="empty-state-cell">
                        لا توجد طلبات مستلمة حاليًا.
                      </td>
                    </tr>
                  ) : (
                    receivedOrders.map((order) => (
                      <tr key={order.id}>
                        <td><span className="id-badge">#{order.id}</span></td>
                        <td><strong>{order.productName}</strong></td>
                        <td><span className="qty-badge">{order.quantity}</span></td>
                        <td>
                          <button
                            className="package-btn"
                            onClick={() => handleStartPackaging(order)}
                          >
                            <IconPackageStart />
                            <span>بدء التغليف</span>
                          </button>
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

      {/* نموذج تفاصيل الصناديق (واجهة "جلب المنتج من الصناديق") */}
      {showProductFetchModal && selectedOrder && (
        <div className="modal-overlay">
          <div className="modal fetch-modal">
            <div className="modal-header">
              <h3>جلب المنتج من الصناديق</h3>
              <button
                className="close-btn"
                onClick={handleCloseProductFetchModal}
              >
                ×
              </button>
            </div>
            <div className="product-fetch-details">
              <div className="order-fetch-banner">
                <h4>الطلب #{selectedOrder.id} — {selectedOrder.productName} (الكمية: {selectedOrder.quantity})</h4>
                {orderStorageDetails.length > 0 && (
                  <span className={`fetch-progress-pill ${allBoxesFetched ? 'done' : ''}`}>
                    تم جلب {fetchedCount} من {orderStorageDetails.length} صناديق
                  </span>
                )}
              </div>

              {/* جدول تفاصيل الصناديق */}
              <div className="storage-details-table-container">
                <table className="storage-details-table">
                  <thead>
                    <tr>
                      <th>ID الصندوق</th>
                      <th>مكان التخزين</th>
                      <th>منطقة التخزين</th>
                      <th>الكمية المطلوب جلبها</th>
                      <th>الحالة</th>
                      <th>فعل</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderStorageDetails.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="empty-state-cell">
                          جاري تحميل تفاصيل الصناديق...
                        </td>
                      </tr>
                    ) : (
                      orderStorageDetails.map((detail) => (
                        <tr key={detail.boxId}>
                          <td><span className="id-badge">#{detail.boxId}</span></td>
                          <td><span className="location-badge">{detail.slotNumber}</span></td>
                          <td><strong>{detail.zone}</strong></td>
                          <td><span className="qty-badge">{detail.fetchQuantity}</span></td>
                          <td>
                            {fetchedBoxes[detail.boxId] ? (
                              <span className="status fetched">تم الجلب</span>
                            ) : (
                              <span className="status pending">قيد الانتظار</span>
                            )}
                          </td>
                          <td>
                            {!fetchedBoxes[detail.boxId] ? (
                              <button
                                className="fetch-btn"
                                onClick={() => handleFetchFromBox(detail.boxId, detail.fetchQuantity)}
                              >
                                تم الجلب
                              </button>
                            ) : (
                              <button className="fetch-btn" disabled>
                                ✓ تم
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* زر "إتمام عملية التغليف" يظهر فقط إذا تم جلب جميع الصناديق */}
              {allBoxesFetched && (
                <div className="modal-actions">
                  <button
                    className="submit-btn"
                    onClick={() => {
                      setShowProductFetchModal(false);
                      setShowPackagingModal(true);
                      setBoxSize('');
                      setProtectionType('');
                    }}
                  >
                    إتمام عملية التغليف
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* نموذج اختيار حجم الصندوق ونوع الحماية */}
      {showPackagingModal && (
        <div className="modal-overlay">
          <div className="modal packaging-modal">
            <div className="modal-header">
              <h3>اختيار حجم الصندوق ونوع الحماية</h3>
              <button
                className="close-btn"
                onClick={() => setShowPackagingModal(false)}
              >
                ×
              </button>
            </div>
            <form className="packaging-form" onSubmit={handleCompletePackaging}>
              {selectedOrder && (
                <div className="order-summary-strip">
                  <span>الطلب #{selectedOrder.id} — {selectedOrder.productName}</span>
                  <span className="qty-badge">الكمية: {selectedOrder.quantity}</span>
                </div>
              )}

              <div className="form-group">
                <label>حجم الصندوق:</label>
                <select
                  value={boxSize}
                  onChange={(e) => setBoxSize(e.target.value)}
                  required
                >
                  <option value="">اختر حجم الصندوق</option>
                  <option value="صغير">صغير</option>
                  <option value="متوسط">متوسط</option>
                  <option value="كبير">كبير</option>
                </select>
              </div>

              <div className="form-group">
                <label>نوع الحماية:</label>
                <select
                  value={protectionType}
                  onChange={(e) => setProtectionType(e.target.value)}
                  required
                >
                  <option value="">اختر نوع الحماية</option>
                  <option value="فقاعات">فقاعات</option>
                  <option value="أكياس هواء">أكياس هواء</option>
                  <option value="بدون حماية">بدون حماية</option>
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowPackagingModal(false)}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  إتمام عملية التغليف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نموذج معلومات التوصيل */}
      {showDeliveryInfoModal && deliveryInfo && (
        <div className="modal-overlay">
          <div className="modal delivery-info-modal">
            <div className="modal-header">
              <h3>معلومات التوصيل</h3>
              <button
                className="close-btn"
                onClick={handleCloseDeliveryInfo}
              >
                ×
              </button>
            </div>
            <div className="delivery-info-content">
              <div className="instruction-card">
                <h4 className="instruction-header">
                  <IconTag />
                  <span>اكتب هذه المعلومات على ورقة — والصقها على الطرد:</span>
                </h4>
                <div className="info-section">
                  <div className="detail-row">
                    <span className="detail-label">اسم المشتري:</span>
                    <span className="detail-value">{deliveryInfo.buyerName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">هاتف المشتري:</span>
                    <span className="detail-value" dir="ltr">{deliveryInfo.buyerPhone}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">العنوان:</span>
                    <span className="detail-value">{deliveryInfo.address}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">الولاية:</span>
                    <span className="detail-value">{deliveryInfo.wilaya}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">مكان التوصيل:</span>
                    <span className="detail-value">{deliveryInfo.deliveryLocation}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">ID الطلب:</span>
                    <span className="detail-value">#{deliveryInfo.orderId}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">اسم المتجر:</span>
                    <span className="detail-value">{deliveryInfo.storeName}</span>
                  </div>
                </div>
              </div>

              <div className="instruction-card">
                <h4 className="instruction-header">
                  <IconEnvelope />
                  <span>اكتب هذه المعلومات في الظرف — وسلمه لفريق الدعم بعد التوصيل:</span>
                </h4>
                <div className="info-section">
                  <div className="detail-row">
                    <span className="detail-label">ID الطلب:</span>
                    <span className="detail-value">#{deliveryInfo.orderId}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">ID التاجر:</span>
                    <span className="detail-value">#{deliveryInfo.merchantId}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">السعر الإجمالي:</span>
                    <span className="detail-value">{deliveryInfo.totalPrice} دج</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">سعر المنتج:</span>
                    <span className="detail-value">{deliveryInfo.productPrice} دج</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">سعر التوصيل:</span>
                    <span className="detail-value">{deliveryInfo.deliveryPrice} دج</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">عدد القطع:</span>
                    <span className="detail-value">{deliveryInfo.quantity}</span>
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  className="submit-btn"
                  onClick={handleCloseDeliveryInfo}
                >
                  تم كتابة المعلومات
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* رسالة النجاح */}
      {showSuccessMessage && (
        <div className="success-message">
          <IconCheck />
          <span>{showSuccessMessage}</span>
        </div>
      )}
    </div>
  );
};

export default Packaging;
