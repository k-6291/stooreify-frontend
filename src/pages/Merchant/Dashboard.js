import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';
import Orders from './Orders';
import Inventory from './Inventory';
import Shipping from './Shipping';
import Bank from './Bank';
import ConfirmationRequests from './ConfirmationRequests';
import Deleted from './Deleted';
import ProfileDropdown from '../../components/ProfileDropdown';
import AtlasChatModal from '../../features/atlas/ui/AtlasChatModal';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  ArcElement
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, ArcElement);

// --- أيقونات SVG ---
const IconAnalytics = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>;
const IconOrders = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>;
const IconInventory = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const IconShipping = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>;
const IconBank = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>;
const IconDeleted = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>;
const IconPhone = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const IconSun = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconClose = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const IconChevronLeft = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;

const AnalyticsPage = ({ darkMode }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState({ confirmedOrders: 0, completedOrders: 0, shippingOrders: 0, cancelledOrders: 0 });
  const [chartData, setChartData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  const fetchData = useCallback(async () => {
    if (!user?.token) return;
    setLoading(true);
    try {
      const [analyticsRes, chartRes, productsRes] = await Promise.all([
        fetch(`${process.env.REACT_APP_API_URL}/api/dashboard/analytics`, { headers: { Authorization: `Bearer ${user.token}` } }),
        fetch(`${process.env.REACT_APP_API_URL}/api/dashboard/chart-data`, { headers: { Authorization: `Bearer ${user.token}` } }),
        fetch(`${process.env.REACT_APP_API_URL}/api/dashboard/top-products`, { headers: { Authorization: `Bearer ${user.token}` } })
      ]);

      if (analyticsRes.ok) setAnalytics(await analyticsRes.json());
      if (chartRes.ok) setChartData(await chartRes.json());
      if (productsRes.ok) setTopProducts(await productsRes.json());
    } catch (error) {
      console.error('فشل جلب البيانات:', error);
    } finally {
      setLoading(false);
    }
  }, [user?.token]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const lineChartData = {
    labels: chartData.map(item => item.day),
    datasets: [{
      data: chartData.map(item => item.orders),
      borderColor: darkMode ? '#FF8F00' : '#FF6B00',
      backgroundColor: darkMode ? 'rgba(255, 143, 0, 0.1)' : 'rgba(255, 107, 0, 0.1)',
      borderWidth: 3,
      pointBackgroundColor: darkMode ? '#FF8F00' : '#FF6B00',
      pointRadius: 5,
      pointHoverRadius: 7,
      tension: 0.4,
      fill: true
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: darkMode ? '#9CA3AF' : '#6B7280' } },
      y: { beginAtZero: true, grid: { color: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }, ticks: { display: false } }
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>جاري تحميل البيانات...</p>
      </div>
    );
  }

  return (
    <div className="analytics-page fade-in">
      <div className="page-header">
        <h2>لوحة التحليلات</h2>
        <p className="page-subtitle">نظرة عامة على أداء متجرك</p>
      </div>

      <div className="stats-grid">
        {[
          { key: 'confirmed', label: 'طلبات مؤكدة', color: '#3B82F6', icon: <IconOrders /> },
          { key: 'completed', label: 'طلبات مكتملة', color: '#10B981', icon: <IconAnalytics /> },
          { key: 'shipping', label: 'قيد التوصيل', color: '#F59E0B', icon: <IconShipping /> },
          { key: 'cancelled', label: 'ملغاة / محذوفة', color: '#EF4444', icon: <IconDeleted /> }
        ].map((card) => (
          <div key={card.key} className="stat-card" style={{ '--card-color': card.color }}>
            <div className="stat-icon-wrapper" style={{ backgroundColor: `${card.color}15`, color: card.color }}>
              {card.icon}
            </div>
            <div className="stat-number">{analytics[card.key + 'Orders'] || 0}</div>
            <div className="stat-label">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3>أداء الطلبات (آخر 7 أيام)</h3>
          <div className="line-chart-wrapper">
            {chartData.length > 0 ? <Line data={lineChartData} options={chartOptions} /> : <p className="no-data-message">لا توجد بيانات متاحة.</p>}
          </div>
        </div>

        <div className="top-products-section">
          <h3>أكثر المنتجات مبيعاً</h3>
          {topProducts.length > 0 ? (
            <div className="top-products-list">
              {topProducts.slice(0, 3).map((product, index) => (
                <div key={product.product_name} className={`top-product-item rank-${index + 1}`}>
                  <span className="product-rank">{index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}</span>
                  <span className="product-name">{product.product_name}</span>
                  <span className="product-quantity">{product.total_quantity} وحدة</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data-message">لا توجد منتجات مباعة بعد.</p>
          )}
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [activePage, setActivePage] = useState('تحليلات');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => sessionStorage.getItem('sidebarCollapsed') === 'true');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [isAtlasChatOpen, setIsAtlasChatOpen] = useState(false);

  useEffect(() => {
    if (darkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
    localStorage.setItem('darkMode', darkMode);

    return () => {
      document.body.classList.remove('dark-mode');
    };
  }, [darkMode]);

  const menuItems = [
    { id: 'تحليلات', icon: <IconAnalytics />, label: 'تحليلات' },
    { id: 'الطلبات', icon: <IconOrders />, label: 'الطلبات' },
    { id: 'المخزون', icon: <IconInventory />, label: 'المخزون' },
    { id: 'المرسل', icon: <IconShipping />, label: 'المرسل' },
    { id: 'البنك', icon: <IconBank />, label: 'البنك' },
    { id: 'المحذوفات', icon: <IconDeleted />, label: 'المحذوفات' },
    { id: 'تأكيد عبر Stooreify', icon: <IconPhone />, label: 'تأكيد عبر Stooreify' },
  ];

  const toggleSidebar = () => {
    const newState = !isSidebarCollapsed;
    setIsSidebarCollapsed(newState);
    sessionStorage.setItem('sidebarCollapsed', String(newState));
  };

  const handleMenuItemClick = (id) => {
    setActivePage(id);
    if (window.innerWidth <= 768) setIsMobileMenuOpen(false);
  };

  const renderContent = () => {
    switch (activePage) {
      case 'الطلبات': return <Orders />;
      case 'المخزون': return <Inventory />;
      case 'المرسل': return <Shipping />;
      case 'البنك': return <Bank />;
      case 'المحذوفات': return <Deleted />;
      case 'تأكيد عبر Stooreify': return <ConfirmationRequests />;
      case 'تحليلات': return <AnalyticsPage darkMode={darkMode} />;
      default: return <div className="empty-page"><h2>{activePage}</h2><p>سيتم إضافة المحتوى قريباً...</p></div>;
    }
  };

return (
    <div className={`dashboard ${darkMode ? 'dark-mode' : ''} ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      
      {/* الهيدر */}
      <header className="dashboard-header">
        <div className="header-right">
          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="فتح القائمة">
            <IconMenu />
          </button>
          <div className="logo">Stooreify</div>
        </div>
        
        <div className="header-left">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="تبديل الوضع">
            {darkMode ? <IconSun /> : <IconMoon />}
          </button>
          <div className="user-info">
            <ProfileDropdown />
          </div>
        </div>
      </header>

      {isMobileMenuOpen && <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />}

      {/* ✅ الشريط الجانبي مع زر التبديل الظاهر دائماً */}
      <aside className="sidebar">
        <div className="sidebar-header">
          {!isSidebarCollapsed && <span className="sidebar-logo">Stooreify</span>}
          <button 
  className="sidebar-toggle-btn" 
  onClick={toggleSidebar} 
  title={isSidebarCollapsed ? "توسيع القائمة" : "طي القائمة"}
>
  {isSidebarCollapsed ? <IconChevronLeft /> : <IconChevronRight />}
</button>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.id}>
                <button 
                  className={`nav-item ${activePage === item.id ? 'active' : ''}`} 
                  onClick={() => handleMenuItemClick(item.id)}
                  title={isSidebarCollapsed ? item.label : ''}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {!isSidebarCollapsed && <span className="nav-text">{item.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        {renderContent()}
      </main>

      {isAtlasChatOpen && <AtlasChatModal onClose={() => setIsAtlasChatOpen(false)} darkMode={darkMode} />}
      <button className="floating-atlas-btn" onClick={() => setIsAtlasChatOpen(true)} aria-label="فتح مساعد أطلس">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </button>
    </div>
  );
};

export default Dashboard;
