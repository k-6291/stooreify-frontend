import React, { useState, useEffect } from 'react';
import './Office.css';
import LogoutButton from '../../components/LogoutButton';
import { useAuth } from '../../context/AuthContext';

// --- أيقونات SVG بصرية ---
const IconPickup = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const IconWithdraw = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>;
const IconInfo = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;
const IconCheck = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconSun = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconChevronLeft = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;

const Office = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('عملية جلب');
  const [deliveryOperations, setDeliveryOperations] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [withdrawalOperations, setWithdrawalOperations] = useState([]);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedWarehouseId, setSelectedWarehouseId] = useState('');
  const [merchantPassword, setMerchantPassword] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState({
    deliveries: false,
    withdrawals: false,
    warehouses: false
  });
  const [processingPickupId, setProcessingPickupId] = useState(null);

  // حالات بصرية فقط للواجهة
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => sessionStorage.getItem('officeSidebarCollapsed') === 'true');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleSidebar = () => {
    const next = !isSidebarCollapsed;
    setIsSidebarCollapsed(next);
    sessionStorage.setItem('officeSidebarCollapsed', String(next));
  };

  // التحقق من الفريق
  useEffect(() => {
    if (user && user.team !== 'office') {
      setErrorMessage('غير مسموح لك بالوصول إلى هذه الصفحة.');
    }
  }, [user]);

  // دالة جلب عمليات الجلب (المنتجات القادمة)
  const fetchDeliveryOperations = async () => {
    if (!user?.token) return;

    setLoading(prev => ({ ...prev, deliveries: true }));
    setErrorMessage('');

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/office/incoming-products`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      console.log('📦 incoming-products response:', data);
      setDeliveryOperations(data.products || []);
    } catch (err) {
      console.error('خطأ في جلب عمليات الجلب:', err);
      setErrorMessage('فشل في جلب بيانات الجلب. تحقق من الخادم والتوكن.');
    } finally {
      setLoading(prev => ({ ...prev, deliveries: false }));
    }
  };

  // دالة جلب طلبات السحب
  const fetchWithdrawalOperations = async () => {
    if (!user?.token) return;

    setLoading(prev => ({ ...prev, withdrawals: true }));

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/office/pending-withdrawals`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      console.log('💸 pending-withdrawals response:', data);
      setWithdrawalOperations(data.withdrawals || []);
    } catch (err) {
      console.error('خطأ في جلب عمليات السحب:', err);
      setErrorMessage('فشل في جلب بيانات السحب.');
    } finally {
      setLoading(prev => ({ ...prev, withdrawals: false }));
    }
  };

  // جلب المستودعات
  const fetchWarehouses = async () => {
    if (!user?.token) return;

    setLoading(prev => ({ ...prev, warehouses: true }));

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/warehouses`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      setWarehouses(data.warehouses || []);
    } catch (err) {
      console.error('فشل في جلب المستودعات:', err);
      setErrorMessage('فشل في جلب المستودعات.');
    } finally {
      setLoading(prev => ({ ...prev, warehouses: false }));
    }
  };

  useEffect(() => {
    if (user?.token) {
      fetchDeliveryOperations();
      fetchWithdrawalOperations();
      fetchWarehouses();
    }
  }, [user?.token]);

  // مساعدة: دالة لاستخراج قيمة المعرف بأمان من كائن المنتج
  const getPickupIdFromDelivery = (delivery) => {
    return delivery?.pickupId || delivery?.pickup_id || delivery?.id || delivery?._id || null;
  };

  const openConfirmModal = (product) => {
    setSelectedProduct(product);
    setSelectedWarehouseId('');
    setShowConfirmModal(true);
  };

  const handleConfirmProductReceipt = async () => {
    if (!selectedProduct || !selectedWarehouseId) {
      setErrorMessage('يرجى اختيار مستودع.');
      return;
    }

    try {
      setProcessingPickupId(selectedProduct.id);

      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/office/confirm-product-receipt`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ productId: selectedProduct.id, warehouse_id: selectedWarehouseId })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }

      await fetchDeliveryOperations();
      setShowSuccessMessage(`تم تأكيد وصول المنتج ${selectedProduct.id} وربطه بالمستودع.`);
      setTimeout(() => setShowSuccessMessage(''), 3500);
    } catch (err) {
      console.error(err);
      setErrorMessage('حدث خطأ أثناء التأكيد: ' + (err.message || 'خطأ غير معروف'));
    } finally {
      setShowConfirmModal(false);
      setSelectedProduct(null);
      setProcessingPickupId(null);
    }
  };

  const handleWithdrawClick = (withdrawal) => {
    setSelectedWithdrawal(withdrawal);
    setShowWithdrawModal(true);
    setMerchantPassword('');
  };

  const handleConfirmWithdrawal = async (e) => {
    e.preventDefault();

    if (!selectedWithdrawal) {
      setErrorMessage('لا توجد عملية سحب محددة.');
      return;
    }

    if (!merchantPassword) {
      setErrorMessage('الرجاء إدخال كلمة سر التاجر.');
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/office/confirm-withdrawal/${selectedWithdrawal.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ merchantPassword })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      setShowWithdrawModal(false);
      setShowSuccessMessage(data.message);
      
      setTimeout(() => {
        setShowSuccessMessage('');
        fetchWithdrawalOperations();
        window.location.reload();
      }, 3000);
    } catch (err) {
      console.error('خطأ في تأكيد السحب:', err);
      setErrorMessage('حدث خطأ أثناء تأكيد السحب: ' + (err.message || 'خطأ غير معروف'));
    }
  };

  const handleTabSelect = (tab) => {
    setActiveTab(tab);
    if (window.innerWidth <= 768) setIsMobileMenuOpen(false);
  };

  return (
    <div className={`office-page ${darkMode ? 'dark-mode' : ''} ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      {/* الهيدر العلوي */}
      <header className="office-header">
        <div className="header-right">
          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="فتح القائمة">
            <IconMenu />
          </button>
          <span className="header-badge">لوحة عمليات المكتب</span>
        </div>

        <div className="user-info">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="تبديل المظهر">
            {darkMode ? <IconSun /> : <IconMoon />}
          </button>
          <div className="user-badge">
            <span>{user?.name} {user?.last_name}</span>
            <span className="user-team-tag">{user?.team === 'office' ? 'فريق المكتب' : 'غير محدد'}</span>
          </div>
          <LogoutButton />
        </div>
      </header>

      {isMobileMenuOpen && <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />}

      {/* القائمة الجانبية على اليمين */}
      <aside className="office-sidebar">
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
                className={`nav-item ${activeTab === 'عملية جلب' ? 'active' : ''}`}
                onClick={() => handleTabSelect('عملية جلب')}
                title={isSidebarCollapsed ? 'عملية جلب' : ''}
              >
                <span className="nav-item-main">
                  <span className="nav-icon"><IconPickup /></span>
                  {!isSidebarCollapsed && <span className="nav-text">عملية جلب</span>}
                </span>
                {!isSidebarCollapsed && <span className="nav-count">{deliveryOperations.length}</span>}
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${activeTab === 'عملية سحب' ? 'active' : ''}`}
                onClick={() => handleTabSelect('عملية سحب')}
                title={isSidebarCollapsed ? 'عملية سحب' : ''}
              >
                <span className="nav-item-main">
                  <span className="nav-icon"><IconWithdraw /></span>
                  {!isSidebarCollapsed && <span className="nav-text">عملية سحب</span>}
                </span>
                {!isSidebarCollapsed && <span className="nav-count">{withdrawalOperations.length}</span>}
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="office-main-content">
        {errorMessage && (
          <div className="error-banner">
            <IconInfo />
            <span>{errorMessage}</span>
          </div>
        )}

        {activeTab === 'عملية جلب' && (
          <div className="delivery-section">
            <div className="section-header">
              <div>
                <h2>عملية الجلب</h2>
                <p className="section-subtitle">استلام المنتجات الواردة من التجار وتوجيهها للمستودعات</p>
              </div>
              <div className="count-pill">
                العمليات المعلّقة: <span>{deliveryOperations.length}</span>
              </div>
            </div>

            {loading.deliveries && (
              <div className="loading-box">
                <div className="spinner"></div>
                <span>جاري تحميل البيانات...</span>
              </div>
            )}

            <div className="delivery-table-container">
              <table className="delivery-table">
                <thead>
                  <tr>
                    <th>ID عملية الجلب</th>
                    <th>اسم التاجر</th>
                    <th>الكمية</th>
                    <th>اسم المنتج</th>
                    <th>مزيد من المعلومات</th>
                    <th>فعل</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveryOperations.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-state-cell">
                        لا توجد عمليات جلب حالياً.
                      </td>
                    </tr>
                  ) : (
                    deliveryOperations.map((delivery, idx) => {
                      const pickupId = getPickupIdFromDelivery(delivery);
                      return (
                        <tr key={idx}>
                          <td><span className="id-badge">#{pickupId || '-'}</span></td>
                          <td><strong>{delivery.merchantName || delivery.storeName || '-'}</strong></td>
                          <td><span className="qty-badge">{delivery.quantity ?? '-'}</span></td>
                          <td>{delivery.productName || delivery.name || '-'}</td>
                          <td>
                            <button
                              className="details-btn"
                              onClick={() => {
                                console.log('تفاصيل:', delivery);
                                alert(JSON.stringify({
                                  id: pickupId,
                                  merchant: delivery.merchantName,
                                  product: delivery.productName,
                                  quantity: delivery.quantity
                                }, null, 2));
                              }}
                            >
                              <IconInfo />
                              <span>تفاصيل</span>
                            </button>
                          </td>
                          <td>
                            <button
                              className="confirm-btn"
                              onClick={() => openConfirmModal(delivery)}
                              disabled={processingPickupId === delivery.id}
                            >
                              <IconCheck />
                              <span>{processingPickupId === delivery.id ? 'جاري المعالجة...' : 'تأكيد'}</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'عملية سحب' && (
          <div className="withdrawal-section">
            <div className="section-header">
              <div>
                <h2>عملية السحب</h2>
                <p className="section-subtitle">مراجعة وتأكيد طلبات سحب الأرباح الخاصة بالتجار</p>
              </div>
              <div className="count-pill">
                طلبات السحب: <span>{withdrawalOperations.length}</span>
              </div>
            </div>

            {loading.withdrawals && (
              <div className="loading-box">
                <div className="spinner"></div>
                <span>جاري تحميل البيانات...</span>
              </div>
            )}

            <div className="withdrawal-table-container">
              <table className="withdrawal-table">
                <thead>
                  <tr>
                    <th>ID عملية السحب</th>
                    <th>اسم التاجر</th>
                    <th>رقم الهاتف</th>
                    <th>المبلغ المطلوب</th>
                    <th>فعل</th>
                  </tr>
                </thead>
                <tbody>
                  {withdrawalOperations.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-state-cell">
                        لا توجد عمليات سحب حالياً.
                      </td>
                    </tr>
                  ) : (
                    withdrawalOperations.map((withdrawal, index) => (
                      <tr key={index}>
                        <td><span className="id-badge">#{withdrawal.id}</span></td>
                        <td><strong>{withdrawal.merchantName}</strong></td>
                        <td dir="ltr" style={{ textAlign: 'right' }}>{withdrawal.merchantPhone || withdrawal.phone}</td>
                        <td><span className="amount-badge">{withdrawal.amount} دج</span></td>
                        <td>
                          <button
                            className="withdraw-btn"
                            onClick={() => handleWithdrawClick(withdrawal)}
                          >
                            <IconCheck />
                            <span>تأكيد عملية السحب</span>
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

      {/* مودال تأكيد وصول المنتج */}
      {showConfirmModal && selectedProduct && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>تأكيد وصول المنتج</h3>
              <button
                className="close-btn"
                onClick={() => {
                  setShowConfirmModal(false);
                  setSelectedProduct(null);
                }}
              >
                ×
              </button>
            </div>
            <div className="confirm-product-content">
              <div className="product-summary-box">
                <p><strong>اسم المنتج:</strong> <span>{selectedProduct.productName || selectedProduct.name || 'غير محدد'}</span></p>
                <p><strong>الكمية:</strong> <span>{selectedProduct.quantity ?? 'غير محدد'}</span></p>
                <p><strong>اسم التاجر:</strong> <span>{selectedProduct.merchantName || selectedProduct.storeName || 'غير محدد'}</span></p>
              </div>

              <div className="form-group">
                <label>اختر المستودع:</label>
                <select
                  value={selectedWarehouseId}
                  onChange={(e) => setSelectedWarehouseId(e.target.value)}
                  required
                >
                  <option value="">اختر مستودعًا</option>
                  {warehouses.map(wh => (
                    <option key={wh.id} value={wh.id}>
                      {wh.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setShowConfirmModal(false);
                  setSelectedProduct(null);
                }}
              >
                إلغاء
              </button>
              <button
                type="button"
                className="submit-btn"
                onClick={handleConfirmProductReceipt}
              >
                إتمام
              </button>
            </div>
          </div>
        </div>
      )}

      {/* نموذج تأكيد عملية السحب */}
      {showWithdrawModal && selectedWithdrawal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>تأكيد عملية السحب</h3>
              <button
                className="close-btn"
                onClick={() => {
                  setShowWithdrawModal(false);
                  setMerchantPassword('');
                }}
              >
                ×
              </button>
            </div>
            <form className="withdraw-form" onSubmit={handleConfirmWithdrawal}>
              <div className="form-group">
                <label>أدخل كلمة سر التاجر:</label>
                <input
                  type="password"
                  value={merchantPassword}
                  onChange={(e) => setMerchantPassword(e.target.value)}
                  placeholder="كلمة السر"
                  required
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setShowWithdrawModal(false);
                    setMerchantPassword('');
                  }}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  تأكيد
                </button>
              </div>
            </form>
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

export default Office;
