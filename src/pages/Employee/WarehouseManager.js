import React, { useState, useEffect } from 'react';
import './Warehouse.css';
import LogoutButton from '../../components/LogoutButton';
import { useAuth } from '../../context/AuthContext';

// --- أيقونات SVG بصرية ---
const IconIncoming = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const IconReturn = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 14 4 9 9 4"></polyline><path d="M20 20v-7a4 4 0 0 0-4-4H4"></path></svg>;
const IconCheck = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const IconInspect = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconPlus = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconSun = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconChevronLeft = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;

const Warehouse = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('المنتجات القادمة');
  const [incomingProducts, setIncomingProducts] = useState([]);
  const [returnRequests, setReturnRequests] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [showStorageModal, setShowStorageModal] = useState(false);
  const [showBoxDetails, setShowBoxDetails] = useState([]);
  const [boxQuantities, setBoxQuantities] = useState([0]);
  const [showInspectionModal, setShowInspectionModal] = useState(false);
  const [inspectionForm, setInspectionForm] = useState({
    status: null,
    restockDecision: null,
    newBoxes: []
  });

  // حالات بصرية للواجهة
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => sessionStorage.getItem('warehouseSidebarCollapsed') === 'true');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleSidebar = () => {
    const next = !isSidebarCollapsed;
    setIsSidebarCollapsed(next);
    sessionStorage.setItem('warehouseSidebarCollapsed', String(next));
  };

  // === جلب البيانات ===
  const fetchReturnRequests = async () => {
    if (!user?.token) return;
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/warehouse/return-requests`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error('فشل في جلب الطلبات المرتجعة');
      const data = await res.json();
      setReturnRequests(data.requests || []);
    } catch (error) {
      alert('فشل في جلب الطلبات المرتجعة.');
    }
  };

  const fetchIncomingProducts = async () => {
    if (!user?.token) return;
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/warehouse/incoming-products`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error('فشل في جلب المنتجات القادمة');
      const data = await res.json();
      setIncomingProducts(data.products || []);
    } catch (error) {
      alert('فشل في جلب المنتجات القادمة.');
    }
  };

  useEffect(() => {
    if (activeTab === 'الطلبات المرتجعة') {
      fetchReturnRequests();
    } else if (activeTab === 'المنتجات القادمة') {
      fetchIncomingProducts();
    }
  }, [activeTab, user?.token]);

  // === التخزين ===
  const handleConfirmClick = (product) => {
    setSelectedProduct(product);
    setShowStorageModal(true);
    setBoxQuantities([0]);
  };

  const addBox = () => {
    setBoxQuantities([...boxQuantities, 0]);
  };

  const updateBoxQuantity = (index, value) => {
    const newQuantities = [...boxQuantities];
    const numValue = Number(value);
    newQuantities[index] = isNaN(numValue) ? 0 : Math.max(0, numValue);
    setBoxQuantities(newQuantities);
  };

  const handleSaveDistribution = async () => {
    if (!selectedProduct || !user?.token) return;

    const total = boxQuantities.reduce((sum, q) => sum + q, 0);
    if (total !== selectedProduct.quantity) {
      alert(`المجموع (${total}) لا يساوي الكمية الإجمالية (${selectedProduct.quantity})`);
      return;
    }

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/warehouse/distribute-boxes`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: selectedProduct.id, boxes: boxQuantities.map(q => ({ quantity: q })) })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setShowStorageModal(false);
      setShowBoxDetails(data.newlyStoredBoxes || []);
    } catch (error) {
      alert('خطأ: ' + error.message);
    }
  };

  const handleFinishBoxDetails = () => {
    setShowBoxDetails([]);
    fetchIncomingProducts();
  };

  // === فحص الإرجاع ===
  const openInspectionModal = (order) => {
    setSelectedReturn(order);
    setShowInspectionModal(true);
    setInspectionForm({ status: null, restockDecision: null, newBoxes: [] });
  };

  const addNewBox = () => {
    setInspectionForm(prev => ({
      ...prev,
      newBoxes: [...prev.newBoxes, { quantity: 1 }]
    }));
  };

  const removeNewBox = (index) => {
    setInspectionForm(prev => ({
      ...prev,
      newBoxes: prev.newBoxes.filter((_, i) => i !== index)
    }));
  };

  const updateNewBoxQuantity = (index, value) => {
    const newQuantities = [...inspectionForm.newBoxes];
    const numValue = Number(value);
    newQuantities[index] = isNaN(numValue) ? 1 : Math.max(1, numValue);
    setInspectionForm(prev => ({ ...prev, newBoxes: newQuantities }));
  };

  const handleInspectionSubmit = async () => {
    if (!selectedReturn || !inspectionForm.status || !user?.token) return;

    try {
      const payload = {
        orderId: selectedReturn.orderId,
        inspectionStatus: inspectionForm.status,
        restockDecision: inspectionForm.restockDecision
      };

      if (inspectionForm.restockDecision === 'new') {
        payload.newBoxes = inspectionForm.newBoxes;
      }

      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/warehouse/inspect-return-item`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'فشل في الفحص');

      if (data.boxDetails && data.boxDetails.length > 0) {
        setShowBoxDetails(data.boxDetails);
      }

      fetchReturnRequests();
      setShowInspectionModal(false);
    } catch (error) {
      alert('خطأ: ' + error.message);
    }
  };

  const menuItems = [
    { id: 'المنتجات القادمة', icon: <IconIncoming />, label: 'المنتجات القادمة', count: incomingProducts.length },
    { id: 'الطلبات المرتجعة', icon: <IconReturn />, label: 'الطلبات المرتجعة', count: returnRequests.length }
  ];

  const handleTabSelect = (id) => {
    setActiveTab(id);
    if (window.innerWidth <= 768) setIsMobileMenuOpen(false);
  };

  const currentDistributedTotal = boxQuantities.reduce((sum, q) => sum + q, 0);

  return (
    <div className={`warehouse-page ${darkMode ? 'dark-mode' : ''} ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      <header className="warehouse-header">
        <div className="header-right">
          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="فتح القائمة">
            <IconMenu />
          </button>
          <span className="header-badge">لوحة عمليات المستودع</span>
        </div>

        <div className="user-info">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="تبديل المظهر">
            {darkMode ? <IconSun /> : <IconMoon />}
          </button>
          <div className="user-badge">
            <span>{user?.name}</span>
            <span className="user-team-tag">{user?.team === 'warehouse' ? 'مستودع' : 'غير محدد'}</span>
          </div>
          <LogoutButton />
        </div>
      </header>

      {isMobileMenuOpen && <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />}

      <aside className="warehouse-sidebar">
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
            {menuItems.map(item => (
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

      <main className="warehouse-main-content">
        {activeTab === 'الطلبات المرتجعة' && (
          <div className="section">
            <div className="section-header">
              <div>
                <h2>الطلبات المرتجعة</h2>
                <p className="section-subtitle">فحص المنتجات المرتجعة وتحديد إمكانية إعادتها للمخزون</p>
              </div>
              <div className="count-pill">
                الطلبات المرتجعة: <span>{returnRequests.length}</span>
              </div>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>ID الطلب</th>
                    <th>اسم المنتج</th>
                    <th>الكمية</th>
                    <th>اسم المتجر</th>
                    <th>سبب الإرجاع</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {returnRequests.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="no-data">لا توجد طلبات مرتجعة</td>
                    </tr>
                  ) : (
                    returnRequests.map(order => (
                      <tr key={order.orderId}>
                        <td><span className="id-badge">#{order.orderId}</span></td>
                        <td><strong>{order.productName}</strong></td>
                        <td><span className="qty-badge">{order.quantity}</span></td>
                        <td>{order.storeName}</td>
                        <td><span className="reason-badge">{order.returnReason || 'غير محدد'}</span></td>
                        <td>
                          <button className="action-btn inspect" onClick={() => openInspectionModal(order)}>
                            <IconInspect />
                            <span>فحص المنتج</span>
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

        {activeTab === 'المنتجات القادمة' && (
          <div className="incoming-section">
            <div className="section-header">
              <div>
                <h2>المنتجات القادمة</h2>
                <p className="section-subtitle">توزيع المنتجات المستلمة على الصناديق وتسكينها في المستودع</p>
              </div>
              <div className="count-pill">
                بانتظار التخزين: <span>{incomingProducts.length}</span>
              </div>
            </div>

            <div className="incoming-table-container">
              <table className="incoming-table">
                <thead>
                  <tr>
                    <th>ID عملية التخزين</th>
                    <th>اسم المنتج</th>
                    <th>الكمية</th>
                    <th>النوع</th>
                    <th>فعل</th>
                  </tr>
                </thead>
                <tbody>
                  {incomingProducts.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="no-data">
                        لا توجد منتجات قادمة حاليًا.
                      </td>
                    </tr>
                  ) : (
                    incomingProducts.map((product) => (
                      <tr key={product.id}>
                        <td><span className="id-badge">#{product.id}</span></td>
                        <td><strong>{product.productName}</strong></td>
                        <td><span className="qty-badge">{product.quantity}</span></td>
                        <td><span className="type-badge">{product.type}</span></td>
                        <td>
                          <button className="action-btn confirm" onClick={() => handleConfirmClick(product)}>
                            <IconCheck />
                            <span>تأكيد التخزين</span>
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

        {/* نافذة التخزين */}
        {showStorageModal && selectedProduct && (
          <div className="modal-overlay" onClick={() => setShowStorageModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>توزيع المنتج على الصناديق</h3>
                <button className="modal-close-x" onClick={() => setShowStorageModal(false)}>×</button>
              </div>

              <div className="modal-body">
                <div className="summary-card">
                  <p><strong>المنتج:</strong> <span>{selectedProduct.productName}</span></p>
                  <p><strong>الكمية الإجمالية:</strong> <span>{selectedProduct.quantity}</span></p>
                </div>

                <div
                  className={`distribution-meter ${
                    currentDistributedTotal === selectedProduct.quantity
                      ? 'matched'
                      : currentDistributedTotal > selectedProduct.quantity
                      ? 'exceeded'
                      : ''
                  }`}
                >
                  <span>الموزّع حالياً: {currentDistributedTotal} / {selectedProduct.quantity}</span>
                  <span>
                    {currentDistributedTotal === selectedProduct.quantity
                      ? 'مكتمل'
                      : currentDistributedTotal > selectedProduct.quantity
                      ? `زيادة: ${currentDistributedTotal - selectedProduct.quantity}`
                      : `المتبقي: ${selectedProduct.quantity - currentDistributedTotal}`}
                  </span>
                </div>

                <div className="boxes-input">
                  {boxQuantities.map((quantity, index) => (
                    <div key={index} className="box-row">
                      <label>الصندوق {index + 1}:</label>
                      <input
                        type="number"
                        min="0"
                        value={quantity}
                        onChange={(e) => updateBoxQuantity(index, e.target.value)}
                      />
                    </div>
                  ))}
                  <button className="add-box-btn" onClick={addBox}>
                    <IconPlus />
                    <span>إضافة صندوق</span>
                  </button>
                </div>
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowStorageModal(false)}>إلغاء</button>
                <button className="save-btn" onClick={handleSaveDistribution}>حفظ التوزيع</button>
              </div>
            </div>
          </div>
        )}

        {/* عرض تفاصيل الصناديق بعد التخزين */}
        {showBoxDetails.length > 0 && (
          <div className="modal-overlay" onClick={handleFinishBoxDetails}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
              <div className="modal-header">
                <h3>تفاصيل الصناديق بعد التخزين</h3>
                <button className="modal-close-x" onClick={handleFinishBoxDetails}>×</button>
              </div>

              <div className="modal-body">
                <div className="stored-table-wrapper">
                  <table className="stored-table">
                    <thead>
                      <tr>
                        <th>ID الصندوق</th>
                        <th>الكمية</th>
                        <th>المنطقة</th>
                        <th>مكان التخزين</th>
                      </tr>
                    </thead>
                    <tbody>
                      {showBoxDetails.map((box, idx) => (
                        <tr key={idx}>
                          <td><span className="id-badge">#{box.boxId}</span></td>
                          <td><span className="qty-badge">{box.quantity}</span></td>
                          <td><strong>{box.zone}</strong></td>
                          <td><span className="location-badge">{box.slot_number}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="modal-actions">
                <button className="finish-btn" onClick={handleFinishBoxDetails}>إنهاء</button>
              </div>
            </div>
          </div>
        )}

        {/* نافذة فحص الإرجاع */}
        {showInspectionModal && selectedReturn && (
          <div className="modal-overlay" onClick={() => setShowInspectionModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>فحص المنتج — الطلب #{selectedReturn.orderId}</h3>
                <button className="modal-close-x" onClick={() => setShowInspectionModal(false)}>×</button>
              </div>

              <div className="modal-body">
                <div className="summary-card">
                  <p><strong>المنتج:</strong> <span>{selectedReturn.productName}</span></p>
                  <p><strong>الكمية:</strong> <span>{selectedReturn.quantity}</span></p>
                </div>

                {!inspectionForm.status ? (
                  <div className="inspection-options">
                    <div className="option-group">
                      <label>حالة المنتج:</label>
                      <div className="choice-grid">
                        <button
                          className="choice-btn good"
                          onClick={() => setInspectionForm(prev => ({ ...prev, status: 'good' }))}
                        >
                          <span>سليم</span>
                        </button>
                        <button
                          className="choice-btn damaged"
                          onClick={() => setInspectionForm(prev => ({ ...prev, status: 'damaged' }))}
                        >
                          <span>تالف</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : inspectionForm.status === 'good' && !inspectionForm.restockDecision ? (
                  <div className="restock-options">
                    <span className="step-label">وجهة إعادة التخزين:</span>
                    <div className="choice-grid">
                      <button
                        className="choice-btn restock"
                        onClick={() => setInspectionForm(prev => ({ ...prev, restockDecision: 'original' }))}
                      >
                        <span>الصندوق الأصلي</span>
                      </button>
                      <button
                        className="choice-btn restock"
                        onClick={() => setInspectionForm(prev => ({ ...prev, restockDecision: 'new' }))}
                      >
                        <span>صندوق جديد</span>
                      </button>
                    </div>
                  </div>
                ) : inspectionForm.restockDecision === 'new' ? (
                  <div className="new-boxes-section">
                    <label className="step-label">أدخل كميات الصناديق الجديدة (المجموع = {selectedReturn.quantity}):</label>
                    <div className="boxes-input">
                      {inspectionForm.newBoxes.map((box, index) => (
                        <div key={index} className="box-row">
                          <label>صندوق {index + 1}:</label>
                          <input
                            type="number"
                            min="1"
                            value={box.quantity}
                            onChange={(e) => updateNewBoxQuantity(index, e.target.value)}
                          />
                          <button type="button" className="remove-box-btn" onClick={() => removeNewBox(index)}>حذف</button>
                        </div>
                      ))}
                      <button className="add-box-btn" onClick={addNewBox}>
                        <IconPlus />
                        <span>إضافة صندوق</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="decision-banner">
                    {inspectionForm.status === 'damaged'
                      ? 'تم تحديد حالة المنتج: تالف — جاهز لتأكيد الفحص.'
                      : 'تم اختيار: إعادة التخزين في الصندوق الأصلي — جاهز لتأكيد الفحص.'}
                  </div>
                )}
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowInspectionModal(false)}>إغلاق</button>
                {inspectionForm.restockDecision === 'new' && (
                  <button className="confirm-inspect-btn" onClick={handleInspectionSubmit}>تأكيد</button>
                )}
                {inspectionForm.status && !(inspectionForm.status === 'good' && !inspectionForm.restockDecision) && inspectionForm.restockDecision !== 'new' && (
                  <button className="confirm-inspect-btn" onClick={handleInspectionSubmit}>تأكيد الفحص</button>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Warehouse;
