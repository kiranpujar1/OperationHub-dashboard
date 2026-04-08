import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  Menu, 
  X, 
  Bell, 
  Search,
  User,
  LogOut,
  ChevronDown
} from 'lucide-react'
import { useLiveData } from '../context/LiveDataContext'
import './DashboardLayout.css'

const DashboardLayout = ({ children, onLogout }) => {
  const {
    notifications,
    unreadCount,
    markAllNotificationsRead,
    relativeTime,
    liveVisitors,
  } = useLiveData()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [profileDropdown, setProfileDropdown] = useState(false)
  const [notificationDropdown, setNotificationDropdown] = useState(false)
  const location = useLocation()
  
  const notificationRef = useRef(null)
  const profileRef = useRef(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationDropdown(false)
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/users', icon: Users, label: 'Users' },
    { path: '/products', icon: Package, label: 'Products' },
    { path: '/orders', icon: ShoppingCart, label: 'Orders' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <LayoutDashboard size={32} color="#4f46e5" />
            {sidebarOpen && <span>Operations Hub</span>}
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              title={!sidebarOpen ? item.label : ''}
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          {sidebarOpen && (
            <div className="sidebar-meta">
              <span className="sidebar-meta-line">Northwind Commerce</span>
              <span className="sidebar-meta-muted">US · Demo dataset</span>
            </div>
          )}
          <button 
            className="nav-item logout-btn"
            onClick={onLogout}
            title={!sidebarOpen ? 'Logout' : ''}
          >
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-left">
            <button 
              className="menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className="search-bar">
              <Search size={20} />
              <input
                type="search"
                placeholder="Search orders, SKUs, customers…"
                aria-label="Global search"
              />
            </div>
            <div
              className="header-live-status"
              title="Simulated activity — updates while you are signed in"
            >
              <span className="live-dot" aria-hidden />
              <span className="live-label">Live</span>
              <span className="live-visitors">
                ~{liveVisitors.toLocaleString()} sessions
              </span>
            </div>
          </div>

          <div className="header-right">
            <div className="notification-dropdown-container" ref={notificationRef}>
              <button 
                className="icon-btn notification-btn"
                onClick={() => setNotificationDropdown(!notificationDropdown)}
                aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="notification-badge">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notificationDropdown && (
                <div className="notification-dropdown">
                  <div className="notification-header">
                    <h3>Notifications</h3>
                    <button
                      type="button"
                      className="mark-read-btn"
                      onClick={() => markAllNotificationsRead()}
                    >
                      Mark all as read
                    </button>
                  </div>
                  <div className="notification-list">
                    {notifications.map((n) => {
                      const Icon =
                        n.type === 'stock'
                          ? Package
                          : n.type === 'user'
                            ? Users
                            : ShoppingCart
                      const iconClass =
                        n.type === 'stock'
                          ? 'warning'
                          : n.type === 'user'
                            ? 'info'
                            : 'success'
                      return (
                        <div
                          key={n.id}
                          className={`notification-item ${n.read ? '' : 'unread'}`}
                        >
                          <div className={`notification-icon ${iconClass}`}>
                            <Icon size={16} />
                          </div>
                          <div className="notification-content">
                            <p className="notification-text">{n.message}</p>
                            <span className="notification-time">
                              {relativeTime(n.createdAt)}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div className="notification-footer">
                    <button type="button" className="view-all-btn">
                      View All Notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="profile-dropdown-container" ref={profileRef}>
              <button 
                className="profile-btn"
                onClick={() => setProfileDropdown(!profileDropdown)}
              >
                <div className="profile-avatar" aria-hidden>
                  KP
                </div>
                <div className="profile-info">
                  <span className="profile-name">Kiran Pujar</span>
                  <span className="profile-role">Operations Lead</span>
                </div>
                <ChevronDown size={16} />
              </button>

              {profileDropdown && (
                <div className="profile-dropdown">
                  <Link to="/settings" className="dropdown-item">
                    <User size={16} />
                    <span>Profile</span>
                  </Link>
                  <Link to="/settings" className="dropdown-item">
                    <Settings size={16} />
                    <span>Settings</span>
                  </Link>
                  <hr />
                  <button className="dropdown-item" onClick={onLogout}>
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
