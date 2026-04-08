import { useState } from 'react'
import { 
  User, 
  Lock, 
  Bell, 
  Palette, 
  Globe, 
  Shield,
  Save,
  Camera,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import './Settings.css'

const Settings = () => {
  const { themeMode, setThemeMode } = useTheme()
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    name: 'Kiran Pujar',
    email: 'kiran.pujar@company.com',
    phone: '+1 234 567 8900',
    location: 'New York, USA',
    bio: 'Operations lead',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    orderUpdates: true,
    weeklyReports: false,
    promotions: false
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'preferences', label: 'Preferences', icon: Globe }
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNotificationChange = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key]
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Settings saved successfully!')
  }

  return (
    <div className="settings-page fade-in">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account settings and preferences</p>
        </div>
      </div>

      <div className="settings-container">
        {/* Tabs */}
        <div className="settings-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="settings-content card">
          {activeTab === 'profile' && (
            <div className="settings-section">
              <div className="section-header">
                <h2>Profile Settings</h2>
                <p>Update your personal information and profile details</p>
              </div>

              {/* Profile Picture */}
              <div className="profile-picture-section">
                <div className="profile-picture">
                  <User size={48} />
                </div>
                <div className="profile-picture-actions">
                  <button className="btn btn-primary">
                    <Camera size={18} />
                    Change Picture
                  </button>
                  <button className="btn btn-outline">Remove</button>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="input-group">
                    <label>
                      <User size={16} />
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="input-group">
                    <label>
                      <Mail size={16} />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="input-group">
                    <label>
                      <Phone size={16} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="input-group">
                    <label>
                      <MapPin size={16} />
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Bio</label>
                  <textarea
                    name="bio"
                    rows="4"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself..."
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    <Save size={18} />
                    Save Changes
                  </button>
                  <button type="button" className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section">
              <div className="section-header">
                <h2>Security Settings</h2>
                <p>Manage your password and security preferences</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label>
                    <Lock size={16} />
                    Current Password
                  </label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleInputChange}
                    placeholder="Enter current password"
                  />
                </div>

                <div className="input-group">
                  <label>
                    <Lock size={16} />
                    New Password
                  </label>
                  <input
                    type="password"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleInputChange}
                    placeholder="Enter new password"
                  />
                </div>

                <div className="input-group">
                  <label>
                    <Lock size={16} />
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Confirm new password"
                  />
                </div>

                <div className="security-info">
                  <Shield size={20} />
                  <div>
                    <h4>Password Requirements</h4>
                    <ul>
                      <li>At least 8 characters long</li>
                      <li>Contains uppercase and lowercase letters</li>
                      <li>Contains at least one number</li>
                      <li>Contains at least one special character</li>
                    </ul>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    <Save size={18} />
                    Update Password
                  </button>
                </div>
              </form>

              <div className="two-factor-section">
                <h3>Two-Factor Authentication</h3>
                <p>Add an extra layer of security to your account</p>
                <button className="btn btn-secondary">Enable 2FA</button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-section">
              <div className="section-header">
                <h2>Notification Preferences</h2>
                <p>Choose what notifications you want to receive</p>
              </div>

              <div className="notification-options">
                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Email Notifications</h4>
                    <p>Receive notifications via email</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.emailNotifications}
                      onChange={() => handleNotificationChange('emailNotifications')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Push Notifications</h4>
                    <p>Receive push notifications on your device</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.pushNotifications}
                      onChange={() => handleNotificationChange('pushNotifications')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Order Updates</h4>
                    <p>Get notified about order status changes</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.orderUpdates}
                      onChange={() => handleNotificationChange('orderUpdates')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Weekly Reports</h4>
                    <p>Receive weekly summary reports</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.weeklyReports}
                      onChange={() => handleNotificationChange('weeklyReports')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Promotions</h4>
                    <p>Receive promotional offers and updates</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.promotions}
                      onChange={() => handleNotificationChange('promotions')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button className="btn btn-primary" onClick={handleSubmit}>
                  <Save size={18} />
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="settings-section">
              <div className="section-header">
                <h2>Appearance Settings</h2>
                <p>Customize how your dashboard looks</p>
              </div>

              <div className="appearance-options">
                <h3>Theme</h3>
                <p className="appearance-hint">
                  Choice applies immediately and is remembered on this device.
                </p>
                <div className="theme-options" role="radiogroup" aria-label="Color theme">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={themeMode === 'light'}
                    className={`theme-option ${themeMode === 'light' ? 'active' : ''}`}
                    onClick={() => setThemeMode('light')}
                  >
                    <div className="theme-preview light" aria-hidden />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={themeMode === 'dark'}
                    className={`theme-option ${themeMode === 'dark' ? 'active' : ''}`}
                    onClick={() => setThemeMode('dark')}
                  >
                    <div className="theme-preview dark" aria-hidden />
                    <span>Dark</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={themeMode === 'auto'}
                    className={`theme-option ${themeMode === 'auto' ? 'active' : ''}`}
                    onClick={() => setThemeMode('auto')}
                  >
                    <div className="theme-preview auto" aria-hidden />
                    <span>Auto</span>
                  </button>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    alert(
                      `Appearance saved. Active theme: ${themeMode === 'auto' ? 'Auto (follows system)' : themeMode}.`
                    )
                  }
                >
                  <Save size={18} />
                  Save Appearance
                </button>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="settings-section">
              <div className="section-header">
                <h2>Preferences</h2>
                <p>Configure your dashboard preferences</p>
              </div>

              <div className="input-group">
                <label>Language</label>
                <select>
                  <option>English (US)</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>

              <div className="input-group">
                <label>Timezone</label>
                <select>
                  <option>UTC-5 (Eastern Time)</option>
                  <option>UTC-6 (Central Time)</option>
                  <option>UTC-7 (Mountain Time)</option>
                  <option>UTC-8 (Pacific Time)</option>
                </select>
              </div>

              <div className="input-group">
                <label>Date Format</label>
                <select>
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>

              <div className="form-actions">
                <button className="btn btn-primary" onClick={handleSubmit}>
                  <Save size={18} />
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings
