import { useState, useEffect, useRef } from 'react'
import {
  Search,
  Edit,
  Trash2,
  Mail,
  Phone,
  MapPin,
  UserPlus,
  Download,
} from 'lucide-react'
import { downloadCsv } from '../utils/exportCsv'
import './Management.css'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  role: 'User',
  location: '',
  status: 'Active',
}

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const nextIdRef = useRef(6)

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 234 567 8900',
      role: 'Admin',
      status: 'Active',
      location: 'New York, USA',
      joinDate: '2023-01-15',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1 234 567 8901',
      role: 'Manager',
      status: 'Active',
      location: 'Los Angeles, USA',
      joinDate: '2023-02-20',
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      phone: '+1 234 567 8902',
      role: 'User',
      status: 'Active',
      location: 'Chicago, USA',
      joinDate: '2023-03-10',
    },
    {
      id: 4,
      name: 'Alice Williams',
      email: 'alice@example.com',
      phone: '+1 234 567 8903',
      role: 'User',
      status: 'Inactive',
      location: 'Houston, USA',
      joinDate: '2023-04-05',
    },
    {
      id: 5,
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      phone: '+1 234 567 8904',
      role: 'Manager',
      status: 'Active',
      location: 'Phoenix, USA',
      joinDate: '2023-05-12',
    },
  ])

  useEffect(() => {
    if (!showModal) return
    if (selectedUser) {
      setForm({
        name: selectedUser.name,
        email: selectedUser.email,
        phone: selectedUser.phone,
        role: selectedUser.role,
        location: selectedUser.location,
        status: selectedUser.status,
      })
    } else {
      setForm(emptyForm)
    }
  }, [showModal, selectedUser])

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers((prev) => prev.filter((user) => user.id !== id))
    }
  }

  const handleEdit = (user) => {
    setSelectedUser(user)
    setShowModal(true)
  }

  const handleAddNew = () => {
    setSelectedUser(null)
    setShowModal(true)
  }

  const handleExport = () => {
    downloadCsv(
      'users-export.csv',
      [
        { key: 'name', header: 'Name' },
        { key: 'email', header: 'Email' },
        { key: 'phone', header: 'Phone' },
        { key: 'role', header: 'Role' },
        { key: 'location', header: 'Location' },
        { key: 'joinDate', header: 'Join Date' },
        { key: 'status', header: 'Status' },
      ],
      users
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    if (!name || !email) return
    const payload = {
      name,
      email,
      phone: form.phone.trim() || '—',
      role: form.role,
      location: form.location.trim() || '—',
      status: form.status,
    }
    if (selectedUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === selectedUser.id ? { ...u, ...payload } : u
        )
      )
    } else {
      const id = nextIdRef.current++
      const joinDate = new Date().toISOString().slice(0, 10)
      setUsers((prev) => [...prev, { id, ...payload, joinDate }])
    }
    setShowModal(false)
    setSelectedUser(null)
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus =
      statusFilter === 'all' || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  return (
    <div className="management-page fade-in">
      <div className="page-header">
        <div>
          <h1>Users Management</h1>
          <p>Manage your users and their permissions</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={handleExport}>
            <Download size={18} />
            Export
          </button>
          <button className="btn btn-primary" onClick={handleAddNew}>
            <UserPlus size={18} />
            Add User
          </button>
        </div>
      </div>

      <div className="mini-stats">
        <div className="mini-stat-card">
          <div className="mini-stat-value">{users.length}</div>
          <div className="mini-stat-label">Total Users</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">
            {users.filter((u) => u.status === 'Active').length}
          </div>
          <div className="mini-stat-label">Active Users</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">
            {users.filter((u) => u.role === 'Admin').length}
          </div>
          <div className="mini-stat-label">Admins</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">
            {users.filter((u) => u.role === 'Manager').length}
          </div>
          <div className="mini-stat-label">Managers</div>
        </div>
      </div>

      <div className="card filters-card">
        <div className="search-filter-bar">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-buttons">
            <select
              className="btn btn-outline"
              style={{ cursor: 'pointer', appearance: 'auto' }}
              aria-label="Filter by role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="all">All roles</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="User">User</option>
            </select>
            <select
              className="btn btn-outline"
              style={{ cursor: 'pointer', appearance: 'auto' }}
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Contact</th>
                <th>Role</th>
                <th>Location</th>
                <th>Join Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar">{user.name.charAt(0)}</div>
                      <div>
                        <div className="user-name">{user.name}</div>
                        <div className="user-email">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <div className="contact-item">
                        <Mail size={14} />
                        {user.email}
                      </div>
                      <div className="contact-item">
                        <Phone size={14} />
                        {user.phone}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge badge-${
                        user.role === 'Admin'
                          ? 'danger'
                          : user.role === 'Manager'
                            ? 'warning'
                            : 'info'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <div className="location-cell">
                      <MapPin size={14} />
                      {user.location}
                    </div>
                  </td>
                  <td>{user.joinDate}</td>
                  <td>
                    <span
                      className={`badge badge-${user.status === 'Active' ? 'success' : 'danger'}`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="action-btn edit-btn"
                        onClick={() => handleEdit(user)}
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        type="button"
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(user.id)}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-modal-title"
          >
            <div className="modal-header">
              <h2 id="user-modal-title">
                {selectedUser ? 'Edit User' : 'Add New User'}
              </h2>
              <button
                type="button"
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="user-name">Full Name</label>
                <input
                  id="user-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="user-email">Email Address</label>
                <input
                  id="user-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="Enter email"
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="user-phone">Phone Number</label>
                <input
                  id="user-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="Enter phone"
                />
              </div>
              <div className="input-group">
                <label htmlFor="user-role">Role</label>
                <select
                  id="user-role"
                  value={form.role}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, role: e.target.value }))
                  }
                >
                  <option value="User">User</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div className="input-group">
                <label htmlFor="user-location">Location</label>
                <input
                  id="user-location"
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, location: e.target.value }))
                  }
                  placeholder="Enter location"
                />
              </div>
              <div className="input-group">
                <label htmlFor="user-status">Status</label>
                <select
                  id="user-status"
                  value={form.status}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, status: e.target.value }))
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {selectedUser ? 'Update User' : 'Add User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Users
