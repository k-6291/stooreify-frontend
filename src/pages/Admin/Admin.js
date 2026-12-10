import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import LogoutButton from '../../components/LogoutButton';
import './Admin.css';

// --- أيقونات SVG بصرية ---
const IconWarehouse = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"></path><path d="M6 18h12"></path><path d="M6 14h12"></path><rect x="6" y="10" width="12" height="12"></rect></svg>;
const IconGrid = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const IconUsers = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const IconPlus = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const IconEdit = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>;
const IconInfo = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;
const IconCheck = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const IconSearch = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconSun = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconChevronLeft = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;

const Admin = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('المستودع');
  const [showAddZoneModal, setShowAddZoneModal] = useState(false);
  const [showEditZoneModal, setShowEditZoneModal] = useState(false);
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
  const [showEmployeeDetailsModal, setShowEmployeeDetailsModal] = useState(false);
  const [showEditEmployeeModal, setShowEditEmployeeModal] = useState(false);
  const [showAddWarehouseModal, setShowAddWarehouseModal] = useState(false);
  const [showEditWarehouseModal, setShowEditWarehouseModal] = useState(false);
  const [selectedZone, setSelectedZone] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedWarehouse, setSelectedWarehouse] = useState(null);
  const [newPlaces, setNewPlaces] = useState('');
  const [editEmployeeData, setEditEmployeeData] = useState({});
  const [showSuccessMessage, setShowSuccessMessage] = useState('');

  // حالات بصرية للواجهة
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => sessionStorage.getItem('adminSidebarCollapsed') === 'true');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleSidebar = () => {
    const next = !isSidebarCollapsed;
    setIsSidebarCollapsed(next);
    sessionStorage.setItem('adminSidebarCollapsed', String(next));
  };

  // حالة لتخزين المستودعات
  const [warehouses, setWarehouses] = useState([]);
  // بيانات المستودع
  const [warehouseZones, setWarehouseZones] = useState([]);
  // بيانات الموظفين
  const [employees, setEmployees] = useState([]);
  // بيانات المديرين
  const [managers, setManagers] = useState([]);

  // بيانات النموذج الجديدة
  const [newZoneData, setNewZoneData] = useState({
    zone: '',
    totalSlots: '',
    warehouseId: ''
  });

  const [newEmployeeData, setNewEmployeeData] = useState({
    firstName: '',
    lastName: '',
    nationalId: '',
    birthDate: '',
    phone: '',
    email: '',
    team: '',
    warehouseId: '',
    password: ''
  });

  const [newWarehouseData, setNewWarehouseData] = useState({
    name: '',
    wilaya: '',
    managerId: ''
  });

  const [editWarehouseData, setEditWarehouseData] = useState({});

  const teams = [
    'فريق المكتب',
    'فريق المستودع',
    'فريق التغليف',
    'فريق الدعم'
  ];

  const wilayas = [
    'أدرار', 'الشلف', 'الأغواط', 'أم البواقي', 'باتنة', 'بجاية', 'بسكرة', 'بشار', 'البليدة', 'البويرة',
    'تامنراست', 'تبسة', 'تلمسان', 'تيارت', 'تيزي وزو', 'الجزائر', 'الجلفة', 'جيجل', 'سطيف', 'سعيدة',
    'سكيكدة', 'سيدي بلعباس', 'عنابة', 'قالمة', 'قسنطينة', 'المدية', 'مستغانم', 'المسيلة', 'معسكر',
    'ورقلة', 'وهران', 'البيض', 'إليزي', 'برج بوعريريج', 'بومرداس', 'الطارف', 'تندوف', 'تيسمسيلت',
    'الوادي', 'خنشلة', 'سوق أهراس', 'تيبازة', 'ميلة', 'عين الدفلى', 'النعامة', 'عين تموشنت', 'غرداية',
    'غليزان', 'تيميمون', 'برج باجي مختار', 'أولاد جلال', 'بني عباس', 'عين صالح', 'عين قزام',
    'تقرت', 'جانت', 'المغير', 'المنيعة'
  ];

  // جلب مناطق التخزين من الخادم
  const fetchStorageZones = async () => {
    if (!user?.token) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/storage-zones`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) throw new Error('فشل في جلب مناطق التخزين');

      const data = await response.json();
      setWarehouseZones(data.zones || []);
    } catch (error) {
      console.error('خطأ في جلب مناطق التخزين:', error.message);
      alert('حدث خطأ أثناء جلب مناطق التخزين.');
    }
  };

  // جلب الموظفين من الخادم
  const fetchEmployees = async () => {
    if (!user?.token) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/employees`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) throw new Error('فشل في جلب الموظفين');

      const data = await response.json();
      setEmployees(data.employees || []);
    } catch (error) {
      console.error('خطأ في جلب الموظفين:', error.message);
      alert('حدث خطأ أثناء جلب الموظفين.');
    }
  };

  // جلب المستودعات من الخادم
  const fetchWarehouses = async () => {
    if (!user?.token) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/warehouses`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) throw new Error('فشل في جلب المستودعات');

      const data = await response.json();
      setWarehouses(data.warehouses || []);
    } catch (error) {
      console.error('خطأ في جلب المستودعات:', error.message);
      alert('حدث خطأ أثناء جلب المستودعات.');
    }
  };

  // جلب المديرين من الخادم
  const fetchManagers = async () => {
    if (!user?.token) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/managers`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      if (!response.ok) throw new Error('فشل في جلب المديرين');

      const data = await response.json();
      setManagers(data.managers || []);
    } catch (error) {
      console.error('خطأ في جلب المديرين:', error.message);
      alert('حدث خطأ أثناء جلب المديرين.');
    }
  };

  useEffect(() => {
    if (user?.token) {
      fetchStorageZones();
      fetchEmployees();
      fetchWarehouses();
      fetchManagers();
    }
  }, [user, activeTab]);

  const handleAddZone = async (e) => {
    e.preventDefault();

    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    if (newZoneData.zone && newZoneData.totalSlots && newZoneData.warehouseId) {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/add-zone`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${user.token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            zone: newZoneData.zone,
            totalSlots: newZoneData.totalSlots,
            warehouse_id: newZoneData.warehouseId
          })
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `HTTP ${response.status}`);
        }

        const addedZoneName = newZoneData.zone;
        setNewZoneData({ zone: '', totalSlots: '', warehouseId: '' });
        setShowAddZoneModal(false);
        setShowSuccessMessage(`تم إضافة المنطقة ${addedZoneName} بنجاح.`);
        setTimeout(() => {
          setShowSuccessMessage('');
          fetchStorageZones();
        }, 3000);
      } catch (error) {
        alert('خطأ في إضافة المنطقة: ' + error.message);
      }
    }
  };

  const handleEditZone = (zone) => {
    setSelectedZone(zone);
    setNewPlaces('');
    setShowEditZoneModal(true);
  };

  const handleSaveZoneEdit = async (e) => {
    e.preventDefault();

    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    if (newPlaces && parseInt(newPlaces) > 0) {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/edit-zone/${selectedZone.id}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${user.token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            additionalPlaces: parseInt(newPlaces)
          })
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `HTTP ${response.status}`);
        }

        setShowEditZoneModal(false);
        setShowSuccessMessage(`تم تعديل المنطقة ${selectedZone.zone} بنجاح.`);
        setTimeout(() => {
          setShowSuccessMessage('');
          fetchStorageZones();
        }, 3000);
      } catch (error) {
        alert('خطأ في تعديل المنطقة: ' + error.message);
      }
    }
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();

    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    if (['فريق التغليف', 'فريق المستودع'].includes(newEmployeeData.team) && !newEmployeeData.warehouseId) {
      alert('يجب اختيار مستودع للموظف.');
      return;
    }

    if (Object.values(newEmployeeData).every(field => field || (field === '' && !['warehouseId'].includes(field)))) {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/add-employee`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${user.token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...newEmployeeData,
            warehouse_id: newEmployeeData.warehouseId || null
          })
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `HTTP ${response.status}`);
        }

        const fullName = `${newEmployeeData.firstName} ${newEmployeeData.lastName}`;
        setNewEmployeeData({
          firstName: '',
          lastName: '',
          nationalId: '',
          birthDate: '',
          phone: '',
          email: '',
          team: '',
          warehouseId: '',
          password: ''
        });
        setShowAddEmployeeModal(false);
        setShowSuccessMessage(`تم إضافة الموظف ${fullName} بنجاح.`);
        setTimeout(() => {
          setShowSuccessMessage('');
          fetchEmployees();
        }, 3000);
      } catch (error) {
        alert('خطأ في إضافة الموظف: ' + error.message);
      }
    }
  };

  const handleAddWarehouse = async (e) => {
    e.preventDefault();
    if (!user?.token) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/warehouses`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newWarehouseData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      const warehouseName = newWarehouseData.name;
      setNewWarehouseData({ name: '', wilaya: '', managerId: '' });
      setShowAddWarehouseModal(false);
      setShowSuccessMessage(`تم إضافة المستودع ${warehouseName} بنجاح.`);
      setTimeout(() => {
        setShowSuccessMessage('');
        fetchWarehouses();
      }, 3000);
    } catch (error) {
      alert('خطأ في إضافة المستودع: ' + error.message);
    }
  };

  const handleEditWarehouse = (warehouse) => {
    setSelectedWarehouse(warehouse);
    setEditWarehouseData({ ...warehouse });
    setShowEditWarehouseModal(true);
  };

  const handleSaveWarehouseEdit = async (e) => {
    e.preventDefault();
    if (!user?.token) return;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/warehouses/${selectedWarehouse.id}/manager`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ managerId: editWarehouseData.manager_id || null })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      setShowEditWarehouseModal(false);
      setShowSuccessMessage(`تم تعديل المدير للمستودع ${editWarehouseData.name} بنجاح.`);
      setTimeout(() => {
        setShowSuccessMessage('');
        fetchWarehouses();
      }, 3000);
    } catch (error) {
      alert('خطأ في تعديل المدير: ' + error.message);
    }
  };

  const handleShowEmployeeDetails = (employee) => {
    setSelectedEmployee(employee);
    setShowEmployeeDetailsModal(true);
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setEditEmployeeData({ ...employee });
    setShowEditEmployeeModal(true);
  };

  const handleSaveEmployeeEdit = async (e) => {
    e.preventDefault();

    if (!user?.token) {
      alert('يجب تسجيل الدخول أولاً.');
      return;
    }

    if (['فريق التغليف', 'فريق المستودع'].includes(editEmployeeData.team) && !(editEmployeeData.warehouse_id || editEmployeeData.warehouseId)) {
      alert('يجب اختيار مستودع للموظف.');
      return;
    }

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/admin/edit-employee/${selectedEmployee.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editEmployeeData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      setShowEditEmployeeModal(false);
      setShowSuccessMessage(`تم تعديل معلومات الموظف ${editEmployeeData.name} ${editEmployeeData.lastName} بنجاح.`);
      setTimeout(() => {
        setShowSuccessMessage('');
        fetchEmployees();
      }, 3000);
    } catch (error) {
      alert('خطأ في تعديل الموظف: ' + error.message);
    }
  };

  const handleTabSelect = (tab) => {
    setActiveTab(tab);
    setSearchTerm('');
    if (window.innerWidth <= 768) setIsMobileMenuOpen(false);
  };

  // تصفية القوائم حسب البحث
  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredWarehouses = !normalizedQuery
    ? warehouses
    : warehouses.filter((wh) => {
        const mgr = managers.find((m) => m.id === wh.manager_id);
        const mgrName = mgr ? `${mgr.name} ${mgr.lastName}` : '';
        return [wh.name, wh.wilaya, mgrName]
          .some((val) => String(val ?? '').toLowerCase().includes(normalizedQuery));
      });

  const filteredZones = !normalizedQuery
    ? warehouseZones
    : warehouseZones.filter((zone) => {
        const whName = warehouses.find((w) => w.id === zone.warehouse_id)?.name || '';
        return [zone.zone, whName]
          .some((val) => String(val ?? '').toLowerCase().includes(normalizedQuery));
      });

  const filteredEmployees = !normalizedQuery
    ? employees
    : employees.filter((emp) => {
        const whName = warehouses.find((w) => w.id === emp.warehouse_id)?.name || '';
        return [emp.id, emp.name, emp.lastName, emp.team, emp.phone, emp.email, whName]
          .some((val) => String(val ?? '').toLowerCase().includes(normalizedQuery));
      });

  return (
    <div className={`admin-page ${darkMode ? 'dark-mode' : ''} ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      {/* الهيدر العلوي */}
      <header className="admin-header">
        <div className="header-right">
          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="فتح القائمة">
            <IconMenu />
          </button>
          <span className="header-badge">لوحة تحكم الإدارة</span>
        </div>

        <div className="user-info">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="تبديل المظهر">
            {darkMode ? <IconSun /> : <IconMoon />}
          </button>
          <div className="user-badge">
            <span>{user?.name ? `${user.name} ${user?.last_name || ''}` : 'الأدمن'}</span>
            <span className="user-team-tag">المدير العام</span>
          </div>
          <LogoutButton />
        </div>
      </header>

      {isMobileMenuOpen && <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />}

      {/* القائمة الجانبية */}
      <aside className="admin-sidebar">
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
                className={`nav-item ${activeTab === 'المستودعات' ? 'active' : ''}`}
                onClick={() => handleTabSelect('المستودعات')}
                title={isSidebarCollapsed ? 'المستودعات' : ''}
              >
                <span className="nav-item-main">
                  <span className="nav-icon"><IconWarehouse /></span>
                  {!isSidebarCollapsed && <span className="nav-text">المستودعات</span>}
                </span>
                {!isSidebarCollapsed && <span className="nav-count">{warehouses.length}</span>}
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${activeTab === 'المستودع' ? 'active' : ''}`}
                onClick={() => handleTabSelect('المستودع')}
                title={isSidebarCollapsed ? 'مناطق التخزين' : ''}
              >
                <span className="nav-item-main">
                  <span className="nav-icon"><IconGrid /></span>
                  {!isSidebarCollapsed && <span className="nav-text">مناطق التخزين</span>}
                </span>
                {!isSidebarCollapsed && <span className="nav-count">{warehouseZones.length}</span>}
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${activeTab === 'الموظفين' ? 'active' : ''}`}
                onClick={() => handleTabSelect('الموظفين')}
                title={isSidebarCollapsed ? 'الموظفين' : ''}
              >
                <span className="nav-item-main">
                  <span className="nav-icon"><IconUsers /></span>
                  {!isSidebarCollapsed && <span className="nav-text">الموظفين</span>}
                </span>
                {!isSidebarCollapsed && <span className="nav-count">{employees.length}</span>}
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="admin-main-content">
        {activeTab === 'المستودعات' && (
          <div className="warehouses-section">
            <div className="section-header">
              <div>
                <h2>المستودعات</h2>
                <p className="section-subtitle">إدارة المستودعات عبر الولايات وتعيين المديرين المسؤولين</p>
              </div>
              <div className="header-controls">
                <div className="search-box">
                  <IconSearch />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="بحث باسم المستودع، الولاية، المدير..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button className="add-btn" onClick={() => setShowAddWarehouseModal(true)}>
                  <IconPlus />
                  <span>إضافة مستودع جديد</span>
                </button>
              </div>
            </div>

            <div className="warehouse-table-container">
              <table className="warehouse-table">
                <thead>
                  <tr>
                    <th>اسم المستودع</th>
                    <th>الولاية</th>
                    <th>الحالة</th>
                    <th>المدير</th>
                    <th>تعديل</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWarehouses.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-state-cell">
                        لا توجد مستودعات حاليًا.
                      </td>
                    </tr>
                  ) : (
                    filteredWarehouses.map((wh) => {
                      const manager = managers.find((m) => m.id === wh.manager_id);
                      return (
                        <tr key={wh.id}>
                          <td><strong>{wh.name}</strong></td>
                          <td><span className="warehouse-pill">{wh.wilaya}</span></td>
                          <td>
                            <span className={`status-pill ${wh.status === 'active' ? 'active' : 'inactive'}`}>
                              {wh.status === 'active' ? 'نشط' : 'معطل'}
                            </span>
                          </td>
                          <td>{manager ? `${manager.name} ${manager.lastName}` : 'لا يوجد'}</td>
                          <td>
                            <button
                              className="edit-btn"
                              onClick={() => handleEditWarehouse(wh)}
                            >
                              <IconEdit />
                              <span>تعديل</span>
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

        {activeTab === 'المستودع' && (
          <div className="warehouse-section">
            <div className="section-header">
              <div>
                <h2>مناطق التخزين</h2>
                <p className="section-subtitle">تنظيم مناطق الرفوف والسعة التخزينية داخل كل مستودع</p>
              </div>
              <div className="header-controls">
                <div className="search-box">
                  <IconSearch />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="بحث برمز المنطقة أو المستودع..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button
                  className="add-btn"
                  onClick={() => setShowAddZoneModal(true)}
                >
                  <IconPlus />
                  <span>إضافة منطقة جديدة</span>
                </button>
              </div>
            </div>

            <div className="warehouse-table-container">
              <table className="warehouse-table">
                <thead>
                  <tr>
                    <th>اسم المنطقة</th>
                    <th>المستودع</th>
                    <th>عدد الأماكن الإجمالي</th>
                    <th>الأماكن المتاحة</th>
                    <th>تعديل</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredZones.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-state-cell">
                        لا توجد مناطق تخزين حاليًا.
                      </td>
                    </tr>
                  ) : (
                    filteredZones.map((zone) => {
                      const availableRatio = zone.totalSlots > 0 ? Math.round((zone.availableSlots / zone.totalSlots) * 100) : 0;
                      const barState = availableRatio === 0 ? 'full' : availableRatio <= 25 ? 'low' : '';
                      return (
                        <tr key={zone.id}>
                          <td><span className="zone-code-badge">{zone.zone}</span></td>
                          <td>
                            <span className="warehouse-pill">
                              {warehouses.find((w) => w.id === zone.warehouse_id)?.name || 'غير محدد'}
                            </span>
                          </td>
                          <td><strong>{zone.totalSlots}</strong></td>
                          <td>
                            <div className="capacity-cell">
                              <strong>{zone.availableSlots}</strong>
                              <div className="capacity-bar" title={`المتاح: ${availableRatio}%`}>
                                <div className={`capacity-fill ${barState}`} style={{ width: `${availableRatio}%` }} />
                              </div>
                            </div>
                          </td>
                          <td>
                            <button
                              className="edit-btn"
                              onClick={() => handleEditZone(zone)}
                            >
                              <IconEdit />
                              <span>تعديل</span>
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

        {activeTab === 'الموظفين' && (
          <div className="employees-section">
            <div className="section-header">
              <div>
                <h2>الموظفين</h2>
                <p className="section-subtitle">إدارة حسابات الموظفين وتوزيعهم على الفرق والمستودعات</p>
              </div>
              <div className="header-controls">
                <div className="search-box">
                  <IconSearch />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="بحث بالاسم، الفريق، الهاتف..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button
                  className="add-btn"
                  onClick={() => setShowAddEmployeeModal(true)}
                >
                  <IconPlus />
                  <span>إضافة موظف جديد</span>
                </button>
              </div>
            </div>

            <div className="employees-table-container">
              <table className="employees-table">
                <thead>
                  <tr>
                    <th>ID الموظف</th>
                    <th>الفريق</th>
                    <th>الاسم</th>
                    <th>رقم الهاتف</th>
                    <th>المستودع</th>
                    <th>مزيد من المعلومات</th>
                    <th>تعديل</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="empty-state-cell">
                        لا توجد موظفين حاليًا.
                      </td>
                    </tr>
                  ) : (
                    filteredEmployees.map((employee) => (
                      <tr key={employee.id}>
                        <td><span className="id-badge">#{employee.id}</span></td>
                        <td><span className="team-pill">{employee.team}</span></td>
                        <td><strong>{employee.name} {employee.lastName}</strong></td>
                        <td><span className="phone-text">{employee.phone}</span></td>
                        <td>
                          {warehouses.find((w) => w.id === employee.warehouse_id)?.name ? (
                            <span className="warehouse-pill">
                              {warehouses.find((w) => w.id === employee.warehouse_id)?.name}
                            </span>
                          ) : (
                            'لا يوجد'
                          )}
                        </td>
                        <td>
                          <button
                            className="details-btn"
                            onClick={() => handleShowEmployeeDetails(employee)}
                          >
                            <IconInfo />
                            <span>تفاصيل</span>
                          </button>
                        </td>
                        <td>
                          <button
                            className="edit-btn"
                            onClick={() => handleEditEmployee(employee)}
                          >
                            <IconEdit />
                            <span>تعديل</span>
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

      {/* نموذج إضافة مستودع جديد */}
      {showAddWarehouseModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>إضافة مستودع جديد</h3>
              <button
                className="close-btn"
                onClick={() => setShowAddWarehouseModal(false)}
              >
                ×
              </button>
            </div>
            <form className="add-warehouse-form" onSubmit={handleAddWarehouse}>
              <div className="form-group">
                <label>اسم المستودع:</label>
                <input
                  type="text"
                  value={newWarehouseData.name}
                  onChange={(e) => setNewWarehouseData({ ...newWarehouseData, name: e.target.value })}
                  placeholder="مثال: مستودع الجزائر الوسطى"
                  required
                />
              </div>

              <div className="form-group">
                <label>الولاية:</label>
                <select
                  value={newWarehouseData.wilaya}
                  onChange={(e) => setNewWarehouseData({ ...newWarehouseData, wilaya: e.target.value })}
                  required
                >
                  <option value="">اختر الولاية</option>
                  {wilayas.map((wilaya) => (
                    <option key={wilaya} value={wilaya}>
                      {wilaya}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>مدير المستودع (اختياري):</label>
                <select
                  value={newWarehouseData.managerId}
                  onChange={(e) => setNewWarehouseData({ ...newWarehouseData, managerId: e.target.value })}
                >
                  <option value="">لا يوجد مدير</option>
                  {managers.map((manager) => (
                    <option key={manager.id} value={manager.id}>
                      {manager.name} {manager.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowAddWarehouseModal(false)}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  إضافة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نموذج تعديل مستودع */}
      {showEditWarehouseModal && selectedWarehouse && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>تعديل مستودع {selectedWarehouse.name}</h3>
              <button
                className="close-btn"
                onClick={() => setShowEditWarehouseModal(false)}
              >
                ×
              </button>
            </div>
            <form className="edit-warehouse-form" onSubmit={handleSaveWarehouseEdit}>
              <div className="form-group">
                <label>اسم المستودع:</label>
                <input
                  type="text"
                  value={editWarehouseData.name || ''}
                  readOnly
                  disabled
                />
              </div>

              <div className="form-group">
                <label>الولاية:</label>
                <input
                  type="text"
                  value={editWarehouseData.wilaya || ''}
                  readOnly
                  disabled
                />
              </div>

              <div className="form-group">
                <label>مدير المستودع:</label>
                <select
                  value={editWarehouseData.manager_id || ''}
                  onChange={(e) => setEditWarehouseData({ ...editWarehouseData, manager_id: e.target.value })}
                >
                  <option value="">لا يوجد مدير</option>
                  {managers.map((manager) => (
                    <option key={manager.id} value={manager.id}>
                      {manager.name} {manager.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowEditWarehouseModal(false)}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  حفظ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نموذج إضافة منطقة جديدة */}
      {showAddZoneModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>إضافة منطقة جديدة</h3>
              <button
                className="close-btn"
                onClick={() => setShowAddZoneModal(false)}
              >
                ×
              </button>
            </div>
            <form className="add-zone-form" onSubmit={handleAddZone}>
              <div className="form-group">
                <label>اسم المنطقة:</label>
                <input
                  type="text"
                  value={newZoneData.zone}
                  onChange={(e) => setNewZoneData({ ...newZoneData, zone: e.target.value })}
                  placeholder="حرف أو حرفين (مثال: A1)"
                  maxLength="2"
                  required
                />
              </div>

              <div className="form-group">
                <label>عدد الأماكن:</label>
                <input
                  type="number"
                  min="1"
                  value={newZoneData.totalSlots}
                  onChange={(e) => setNewZoneData({ ...newZoneData, totalSlots: e.target.value })}
                  placeholder="مثال: 50"
                  required
                />
              </div>

              <div className="form-group">
                <label>المستودع:</label>
                <select
                  value={newZoneData.warehouseId}
                  onChange={(e) => setNewZoneData({ ...newZoneData, warehouseId: e.target.value })}
                  required
                >
                  <option value="">اختر مستودع</option>
                  {warehouses.map((wh) => (
                    <option key={wh.id} value={wh.id}>
                      {wh.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowAddZoneModal(false)}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  إضافة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نموذج تعديل منطقة */}
      {showEditZoneModal && selectedZone && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>تعديل منطقة {selectedZone.zone}</h3>
              <button
                className="close-btn"
                onClick={() => setShowEditZoneModal(false)}
              >
                ×
              </button>
            </div>
            <form className="edit-zone-form" onSubmit={handleSaveZoneEdit}>
              <div className="form-group">
                <label>إضافة أماكن جديدة:</label>
                <input
                  type="number"
                  min="1"
                  value={newPlaces}
                  onChange={(e) => setNewPlaces(e.target.value)}
                  placeholder="عدد الأماكن الإضافية"
                  required
                />
              </div>

              <div className="info-text">
                <IconInfo />
                <span>ملاحظة: لا يمكن حذف الأماكن، فقط إضافة أماكن جديدة.</span>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowEditZoneModal(false)}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  حفظ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نموذج إضافة موظف جديد */}
      {showAddEmployeeModal && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <h3>إضافة موظف جديد</h3>
              <button
                className="close-btn"
                onClick={() => setShowAddEmployeeModal(false)}
              >
                ×
              </button>
            </div>
            <form className="add-employee-form" onSubmit={handleAddEmployee}>
              <div className="form-grid">
                <div className="form-group">
                  <label>الاسم:</label>
                  <input
                    type="text"
                    value={newEmployeeData.firstName}
                    onChange={(e) => setNewEmployeeData({ ...newEmployeeData, firstName: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>اللقب:</label>
                  <input
                    type="text"
                    value={newEmployeeData.lastName}
                    onChange={(e) => setNewEmployeeData({ ...newEmployeeData, lastName: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>رقم التعريف الوطني:</label>
                  <input
                    type="text"
                    value={newEmployeeData.nationalId}
                    onChange={(e) => setNewEmployeeData({ ...newEmployeeData, nationalId: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>تاريخ الميلاد:</label>
                  <input
                    type="date"
                    value={newEmployeeData.birthDate}
                    onChange={(e) => setNewEmployeeData({ ...newEmployeeData, birthDate: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>رقم الهاتف:</label>
                  <input
                    type="tel"
                    value={newEmployeeData.phone}
                    onChange={(e) => setNewEmployeeData({ ...newEmployeeData, phone: e.target.value })}
                    placeholder="05XXXXXXXX"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>الإيميل:</label>
                  <input
                    type="email"
                    value={newEmployeeData.email}
                    onChange={(e) => setNewEmployeeData({ ...newEmployeeData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>كلمة السر:</label>
                  <input
                    type="password"
                    value={newEmployeeData.password}
                    onChange={(e) => setNewEmployeeData({ ...newEmployeeData, password: e.target.value })}
                    placeholder="6 أحرف على الأقل"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>الفريق:</label>
                  <select
                    value={newEmployeeData.team}
                    onChange={(e) => setNewEmployeeData({ ...newEmployeeData, team: e.target.value })}
                    required
                  >
                    <option value="">اختر الفريق</option>
                    {teams.map((team) => (
                      <option key={team} value={team}>
                        {team}
                      </option>
                    ))}
                  </select>
                </div>

                {/* عرض خانة اختيار المستودع إذا كان الفريق متعلقًا بالمستودع أو التغليف */}
                {['فريق التغليف', 'فريق المستودع'].includes(newEmployeeData.team) && (
                  <div className="form-group full-width">
                    <label>المستودع:</label>
                    <select
                      value={newEmployeeData.warehouseId}
                      onChange={(e) => setNewEmployeeData({ ...newEmployeeData, warehouseId: e.target.value })}
                      required
                    >
                      <option value="">اختر مستودع</option>
                      {warehouses.map((wh) => (
                        <option key={wh.id} value={wh.id}>
                          {wh.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowAddEmployeeModal(false)}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  إضافة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نموذج تفاصيل الموظف */}
      {showEmployeeDetailsModal && selectedEmployee && (
        <div className="modal-overlay">
          <div className="modal details-modal">
            <div className="modal-header">
              <h3>تفاصيل الموظف</h3>
              <button
                className="close-btn"
                onClick={() => setShowEmployeeDetailsModal(false)}
              >
                ×
              </button>
            </div>
            <div className="employee-details">
              <div className="employee-profile-banner">
                <div>
                  <h4>{selectedEmployee.name} {selectedEmployee.lastName}</h4>
                  <span>ID الموظف: #{selectedEmployee.id}</span>
                </div>
                <span className="team-pill">{selectedEmployee.team}</span>
              </div>

              <div className="details-card">
                <div className="detail-row">
                  <span className="detail-label">ID الموظف:</span>
                  <span className="detail-value">#{selectedEmployee.id}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">الاسم الكامل:</span>
                  <span className="detail-value">{selectedEmployee.name} {selectedEmployee.lastName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">رقم التعريف الوطني:</span>
                  <span className="detail-value">{selectedEmployee.national_id}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">تاريخ الميلاد:</span>
                  <span className="detail-value">{selectedEmployee.birth_date}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">رقم الهاتف:</span>
                  <span className="detail-value" dir="ltr">{selectedEmployee.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">الإيميل:</span>
                  <span className="detail-value">{selectedEmployee.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">الفريق:</span>
                  <span className="detail-value">{selectedEmployee.team}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">المستودع:</span>
                  <span className="detail-value">{warehouses.find((w) => w.id === selectedEmployee.warehouse_id)?.name || 'لا يوجد'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* نموذج تعديل موظف */}
      {showEditEmployeeModal && selectedEmployee && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <h3>تعديل معلومات الموظف</h3>
              <button
                className="close-btn"
                onClick={() => setShowEditEmployeeModal(false)}
              >
                ×
              </button>
            </div>
            <form className="edit-employee-form" onSubmit={handleSaveEmployeeEdit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>الاسم:</label>
                  <input
                    type="text"
                    value={editEmployeeData.name || ''}
                    onChange={(e) => setEditEmployeeData({ ...editEmployeeData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>اللقب:</label>
                  <input
                    type="text"
                    value={editEmployeeData.lastName || ''}
                    onChange={(e) => setEditEmployeeData({ ...editEmployeeData, lastName: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>رقم التعريف الوطني:</label>
                  <input
                    type="text"
                    value={editEmployeeData.national_id || ''}
                    onChange={(e) => setEditEmployeeData({ ...editEmployeeData, national_id: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>تاريخ الميلاد:</label>
                  <input
                    type="date"
                    value={editEmployeeData.birth_date || ''}
                    onChange={(e) => setEditEmployeeData({ ...editEmployeeData, birth_date: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>رقم الهاتف:</label>
                  <input
                    type="tel"
                    value={editEmployeeData.phone || ''}
                    onChange={(e) => setEditEmployeeData({ ...editEmployeeData, phone: e.target.value })}
                    placeholder="05XXXXXXXX"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>الإيميل:</label>
                  <input
                    type="email"
                    value={editEmployeeData.email || ''}
                    onChange={(e) => setEditEmployeeData({ ...editEmployeeData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>الفريق:</label>
                  <select
                    value={editEmployeeData.team || ''}
                    onChange={(e) => setEditEmployeeData({ ...editEmployeeData, team: e.target.value })}
                    required
                  >
                    <option value="">اختر الفريق</option>
                    {teams.map((team) => (
                      <option key={team} value={team}>
                        {team}
                      </option>
                    ))}
                  </select>
                </div>

                {/* عرض خانة اختيار المستودع إذا كان الفريق متعلقًا بالمستودع أو التغليف */}
                {['فريق التغليف', 'فريق المستودع'].includes(editEmployeeData.team) && (
                  <div className="form-group full-width">
                    <label>المستودع:</label>
                    <select
                      value={editEmployeeData.warehouse_id || ''}
                      onChange={(e) => setEditEmployeeData({ ...editEmployeeData, warehouse_id: e.target.value, warehouseId: e.target.value })}
                      required
                    >
                      <option value="">اختر مستودع</option>
                      {warehouses.map((wh) => (
                        <option key={wh.id} value={wh.id}>
                          {wh.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowEditEmployeeModal(false)}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  حفظ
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

export default Admin;
