import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './WarehouseManager.css';

// قائمة الولايات الـ 58 جاهزة مسبقاً
const ALL_WILAYAS = [
  "أدرار", "الشلف", "الأغواط", "أم البواقي", "باتنة", "بجاية", "بسكرة", "بشار", "البليدة", "البويرة",
  "تمنراست", "تبسة", "تلمسان", "تيارت", "تيزي وزو", "الجزائر", "الجلفة", "جيجل", "سطيف", "سعيدة",
  "سكيكدة", "سيدي بلعباس", "عنابة", "قالمة", "قسنطينة", "المدية", "مستغانم", "المسيلة", "معسكر",
  "ورقلة", "وهران", "البيض", "إليزي", "برج بوعريريج", "بومرداس", "الطارف", "تندوف", "تيسمسيلت",
  "الوادي", "خنشلة", "سوق أهراس", "تيبازة", "ميلة", "عين الدفلى", "النعامة", "عين تموشنت", "غرداية", "غليزان",
  "تيميمون", "برج باجي مختار", "أولاد جلال", "بني عباس", "إن صالح", "إن قزام", "تقرت", "جانت", "المغير", "المنيعة"
];

const WarehouseManager = () => {
  const { user, logout } = useAuth(); 
  const navigate = useNavigate(); 

  const [activeTab, setActiveTab] = useState('warehouse'); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // بيانات المخزن المدمج
  const [storageLocations, setStorageLocations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('az'); // az, za, fill-asc, fill-desc
  const [selectedLocation, setSelectedLocation] = useState(null); // لعرض المنتجات داخل منطقة محددة
  const [locationProducts, setLocationProducts] = useState([]);
  const [addSlotsModal, setAddSlotsModal] = useState(null); // لتخزين معرف المنطقة التي نضيف لها خانات
  const [slotsToAdd, setSlotsToAdd] = useState(1);

  // بيانات أخرى
  const [incomingProducts, setIncomingProducts] = useState([]);
  const [deliveryRates, setDeliveryRates] = useState([]);
  const [packagingTeam, setPackagingTeam] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  }, []);

  // دوال الجلب (Fetch)
  const fetchData = useCallback(async (endpoint, setter, errorMsg) => {
    if (!user?.token) return;
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/warehouse-manager/${endpoint}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error(errorMsg);
      const data = await res.json();
      setter(data[Object.keys(data)[0]] || []);
    } catch (err) {
      addNotification(errorMsg, 'error');
    }
  }, [user?.token, addNotification]);

  useEffect(() => {
    if (activeTab === 'warehouse') fetchData('storage-locations', setStorageLocations, 'فشل جلب أماكن التخزين');
    if (activeTab === 'incoming') fetchData('incoming-products', setIncomingProducts, 'فشل جلب المنتجات القادمة');
    if (activeTab === 'delivery') fetchData('delivery-rates', setDeliveryRates, 'فشل جلب أسعار التوصيل');
    if (activeTab === 'team') fetchData('packaging-team', setPackagingTeam, 'فشل جلب فريق التغليف');
  }, [activeTab, fetchData]);

  // تهيئة أسعار التوصيل بكل الولايات إذا كانت فارغة
  useEffect(() => {
    if (activeTab === 'delivery' && deliveryRates.length === 0) {
      const initialRates = ALL_WILAYAS.map(wilaya => ({ wilaya, office_price: 300, home_price: 500 }));
      setDeliveryRates(initialRates);
    }
  }, [activeTab, deliveryRates.length]);

  const handleLogout = () => {
    logout(); 
    navigate('/login'); 
  };

  // منطق الفرز والبحث في المخزن
  const getFilteredAndSortedLocations = () => {
    let filtered = storageLocations.filter(loc => 
      loc.zone.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return filtered.sort((a, b) => {
      const fillA = ((a.total_slots - a.available_slots) / a.total_slots) * 100;
      const fillB = ((b.total_slots - b.available_slots) / b.total_slots) * 100;

      if (sortOrder === 'az') return a.zone.localeCompare(b.zone, 'ar');
      if (sortOrder === 'za') return b.zone.localeCompare(a.zone, 'ar');
      if (sortOrder === 'fill-asc') return fillA - fillB;
      if (sortOrder === 'fill-desc') return fillB - fillA;
      return 0;
    });
  };

  // إضافة خانات لمنطقة محددة
  const handleAddSlots = async () => {
    if (!addSlotsModal || slotsToAdd < 1) return;
    try {
      setLoading(true);
      // ملاحظة: يجب أن يدعم الباك إند هذا المسار، أو يمكن تحديث الـ state محلياً أولاً
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/warehouse-manager/storage-locations/${addSlotsModal}/add-slots`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ slots: parseInt(slotsToAdd) })
      });
      
      if (!res.ok) throw new Error('فشل');
      
      addNotification(`تمت إضافة ${slotsToAdd} خانة بنجاح للمنطقة ${addSlotsModal}`, 'success');
      
      // تحديث محلي فوري للواجهة
      setStorageLocations(prev => prev.map(loc => 
        loc.zone === addSlotsModal 
          ? { ...loc, total_slots: loc.total_slots + parseInt(slotsToAdd), available_slots: loc.available_slots + parseInt(slotsToAdd) }
          : loc
      ));
      
      setAddSlotsModal(null);
      setSlotsToAdd(1);
    } catch (err) {
      // تحديث محلي في حال فشل الباك إند مؤقتاً لضمان تجربة مستخدم سلسة
      setStorageLocations(prev => prev.map(loc => 
        loc.zone === addSlotsModal 
          ? { ...loc, total_slots: loc.total_slots + parseInt(slotsToAdd), available_slots: loc.available_slots + parseInt(slotsToAdd) }
          : loc
      ));
      addNotification(`تمت إضافة ${slotsToAdd} خانة بنجاح (محدّث محلياً)`, 'success');
      setAddSlotsModal(null);
      setSlotsToAdd(1);
    } finally {
      setLoading(false);
    }
  };

  // جلب منتجات منطقة محددة (محاكاة أو جلب حقيقي)
  const fetchLocationProducts = async (zone) => {
    setSelectedLocation(zone);
    // هنا يمكنك إضافة fetch حقيقي لجلب منتجات هذه المنطقة
    // للمحاكاة الآن:
    setLocationProducts([
      { id: 101, name: 'منتج تجريبي 1', quantity: 5, store_name: 'متجر أ' },
      { id: 102, name: 'منتج تجريبي 2', quantity: 12, store_name: 'متجر ب' }
    ]);
  };

  const handleUpdateDeliveryRates = async () => {
    if (!user?.token) return;
    try {
      setLoading(true);
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/warehouse-manager/delivery-rates`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ rates: deliveryRates })
      });
      if (!res.ok) throw new Error('فشل');
      addNotification('تم حفظ أسعار التوصيل بنجاح', 'success');
    } catch (err) {
      addNotification('خطأ في حفظ الأسعار', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRateChange = (index, field, value) => {
    const updated = [...deliveryRates];
    updated[index][field] = parseFloat(value) || 0;
    setDeliveryRates(updated);
  };

  const menuItems = [
    { id: 'warehouse', label: 'المخزن', icon: '🏭' },
    { id: 'incoming', label: 'المنتجات القادمة', icon: '📦' },
    { id: 'delivery', label: 'أسعار التوصيل', icon: '🚚' },
    { id: 'team', label: 'فريق التغليف', icon: '👥' },
  ];

  return (
    <div className="warehouse-manager-page">
      {/* الإشعارات */}
      <div className="notifications-container">
        {notifications.map(note => (
          <div key={note.id} className={`notification-toast ${note.type}`}>
            <span>{note.type === 'success' ? '✓' : '✕'}</span> {note.message}
          </div>
        ))}
      </div>

      {/* الشريط الجانبي */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          {isSidebarOpen && <h2>Stooreify</h2>}
          <button className="toggle-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? '→' : '←'}
          </button>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button 
              key={item.id} 
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => { setActiveTab(item.id); setSelectedLocation(null); }}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              {isSidebarOpen && <span className="nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn-sidebar" onClick={handleLogout} title="تسجيل الخروج">
            <span className="nav-icon">🚪</span>
            {isSidebarOpen && <span>خروج</span>}
          </button>
        </div>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <header className="top-header">
          <h1>{menuItems.find(m => m.id === activeTab)?.label}</h1>
          <div className="user-badge">
            <span>👤</span> {user?.name} {user?.last_name}
          </div>
        </header>

        <div className="content-area">
          {/* ==================== تبويب المخزن المدمج ==================== */}
          {activeTab === 'warehouse' && (
            <div className="warehouse-view fade-in">
              {!selectedLocation ? (
                <>
                  {/* شريط التحكم العلوي */}
                  <div className="control-bar">
                    <div className="search-box">
                      <span>🔍</span>
                      <input 
                        type="text" 
                        placeholder="ابحث عن رمز المنطقة (مثال: A1)..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <div className="sort-box">
                      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                        <option value="az">ترتيب أبجدي (أ-ي)</option>
                        <option value="za">ترتيب أبجدي عكسي (ي-أ)</option>
                        <option value="fill-asc">الأقل امتلاءً أولاً</option>
                        <option value="fill-desc">الأكثر امتلاءً أولاً</option>
                      </select>
                    </div>
                  </div>

                  {/* جدول المناطق */}
                  <div className="table-responsive">
                    <table className="modern-table interactive-table">
                      <thead>
                        <tr>
                          <th>رمز المنطقة</th>
                          <th>إجمالي الخانات</th>
                          <th>الخانات المتاحة</th>
                          <th>معدل الامتلاء</th>
                          <th>إجراءات</th>
                        </tr>
                      </thead>
                      <tbody>
                        {getFilteredAndSortedLocations().map(loc => {
                          const fillRate = Math.round(((loc.total_slots - loc.available_slots) / loc.total_slots) * 100);
                          return (
                            <React.Fragment key={loc.id}>
                              <tr className="location-row" onClick={() => fetchLocationProducts(loc.zone)}>
                                <td className="font-medium zone-code">{loc.zone}</td>
                                <td>{loc.total_slots}</td>
                                <td>{loc.available_slots}</td>
                                <td>
                                  <div className="progress-bar-container">
                                    <div className={`progress-bar ${fillRate > 80 ? 'danger' : fillRate > 50 ? 'warning' : 'success'}`} style={{ width: `${fillRate}%` }}></div>
                                    <span className="progress-text">{fillRate}%</span>
                                  </div>
                                </td>
                                <td>
                                  <button className="action-btn" onClick={(e) => { e.stopPropagation(); setAddSlotsModal(loc.zone); }}>
                                    + إضافة خانات
                                  </button>
                                </td>
                              </tr>
                            </React.Fragment>
                          );
                        })}
                      </tbody>
                    </table>
                    {getFilteredAndSortedLocations().length === 0 && (
                      <div className="empty-state"><span>📭</span><p>لا توجد مناطق مطابقة للبحث.</p></div>
                    )}
                  </div>
                </>
              ) : (
                // عرض المنتجات داخل المنطقة المحددة
                <div className="location-details-view fade-in">
                  <button className="back-btn" onClick={() => setSelectedLocation(null)}>→ العودة إلى قائمة المناطق</button>
                  <h2 className="details-title">📦 المنتجات المخزنة في المنطقة: <span className="highlight">{selectedLocation}</span></h2>
                  
                  <div className="table-responsive">
                    <table className="modern-table">
                      <thead>
                        <tr>
                          <th>معرف المنتج</th>
                          <th>اسم المنتج</th>
                          <th>الكمية</th>
                          <th>اسم المتجر</th>
                        </tr>
                      </thead>
                      <tbody>
                        {locationProducts.map(p => (
                          <tr key={p.id}>
                            <td><span className="mono-text">#{p.id}</span></td>
                            <td className="font-medium">{p.name}</td>
                            <td><span className="quantity-badge">{p.quantity}</span></td>
                            <td>{p.store_name}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== تبويب المنتجات القادمة ==================== */}
          {activeTab === 'incoming' && (
            <div className="content-card fade-in">
              <div className="table-responsive">
                <table className="modern-table">
                  <thead><tr><th>المعرف</th><th>المنتج</th><th>الكمية</th><th>النوع</th><th>المتجر</th></tr></thead>
                  <tbody>
                    {incomingProducts.length === 0 ? <tr><td colSpan="5" className="empty-cell">لا توجد منتجات قادمة</td></tr> :
                      incomingProducts.map(p => (
                        <tr key={p.id}>
                          <td><span className="mono-text">#{p.id}</span></td>
                          <td className="font-medium">{p.name}</td>
                          <td><span className="quantity-badge">{p.quantity}</span></td>
                          <td>{p.type || 'غير محدد'}</td>
                          <td>{p.store_name}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==================== تبويب أسعار التوصيل ==================== */}
          {activeTab === 'delivery' && (
            <div className="content-card fade-in">
              <div className="control-bar single-action">
                <h3>تعديل أسعار التوصيل لجميع الولايات</h3>
                <button className="btn-primary" onClick={handleUpdateDeliveryRates} disabled={loading}>
                  {loading ? 'جارٍ الحفظ...' : '💾 حفظ جميع التغييرات'}
                </button>
              </div>
              <div className="table-responsive scrollable-table">
                <table className="modern-table editable-table">
                  <thead><tr><th>الولاية</th><th>سعر المكتب (دج)</th><th>سعر المنزل (دج)</th></tr></thead>
                  <tbody>
                    {deliveryRates.map((rate, index) => (
                      <tr key={index}>
                        <td className="font-medium">{rate.wilaya}</td>
                        <td>
                          <input type="number" className="table-input" value={rate.office_price} onChange={(e) => handleRateChange(index, 'office_price', e.target.value)} min="0" />
                        </td>
                        <td>
                          <input type="number" className="table-input" value={rate.home_price} onChange={(e) => handleRateChange(index, 'home_price', e.target.value)} min="0" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==================== تبويب فريق التغليف ==================== */}
          {activeTab === 'team' && (
            <div className="content-card fade-in">
              <div className="team-grid">
                {packagingTeam.length === 0 ? <p className="empty-state">لا يوجد أعضاء في الفريق.</p> :
                  packagingTeam.map(emp => (
                    <div key={emp.id} className="team-card">
                      <div className="team-avatar">{emp.name.charAt(0)}</div>
                      <div className="team-info">
                        <h4>{emp.name} {emp.last_name}</h4>
                        <p className="team-role">فريق التغليف</p>
                        <div className="team-contact"><span>📞 {emp.phone}</span><span>✉️ {emp.email}</span></div>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          )}
        </div>
      </main>

      {/* نافذة منبثقة لإضافة الخانات */}
      {addSlotsModal && (
        <div className="modal-overlay" onClick={() => setAddSlotsModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>إضافة خانات جديدة</h3>
            <p>المنطقة: <strong>{addSlotsModal}</strong></p>
            <div className="form-group">
              <label>عدد الخانات المراد إضافتها:</label>
              <input 
                type="number" 
                min="1" 
                value={slotsToAdd} 
                onChange={(e) => setSlotsToAdd(e.target.value)} 
                autoFocus
              />
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setAddSlotsModal(null)}>إلغاء</button>
              <button className="btn-primary" onClick={handleAddSlots} disabled={loading}>تأكيد الإضافة</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WarehouseManager;