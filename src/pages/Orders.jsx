import { useState, useEffect, useMemo } from 'react'
import {
  Search,
  Eye,
  Download,
  ShoppingCart,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  CircleDot,
} from 'lucide-react'
import { useLiveData } from '../context/LiveDataContext'
import { downloadCsv } from '../utils/exportCsv'
import './Management.css'

const STATUS_OPTIONS = [
  'Pending',
  'Processing',
  'In Transit',
  'Delivered',
  'Cancelled',
]
const PAYMENT_OPTIONS = ['Pending', 'Paid', 'Refunded']

const Orders = () => {
  const { orders, updateOrder } = useLiveData()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [draftStatus, setDraftStatus] = useState('')
  const [draftPayment, setDraftPayment] = useState('')

  const liveOrder = useMemo(() => {
    if (!selectedOrder) return null
    return orders.find((o) => o.id === selectedOrder.id) ?? selectedOrder
  }, [orders, selectedOrder])

  useEffect(() => {
    if (!liveOrder || !showModal) return
    setDraftStatus(liveOrder.status)
    setDraftPayment(liveOrder.paymentStatus)
  }, [liveOrder, showModal])

  const handleViewDetails = (order) => {
    setSelectedOrder(order)
    setShowModal(true)
  }

  const handleExport = () => {
    downloadCsv(
      'orders-export.csv',
      [
        { key: 'id', header: 'Order ID' },
        { key: 'customer', header: 'Customer' },
        { key: 'email', header: 'Email' },
        { key: 'phone', header: 'Phone' },
        { key: 'product', header: 'Product' },
        { key: 'quantity', header: 'Quantity' },
        { key: 'amount', header: 'Amount' },
        { key: 'date', header: 'Date' },
        { key: 'paymentStatus', header: 'Payment' },
        { key: 'status', header: 'Status' },
      ],
      orders
    )
  }

  const handleApplyStatus = () => {
    if (!liveOrder) return
    updateOrder(liveOrder.id, {
      status: draftStatus,
      paymentStatus: draftPayment,
    })
    setShowModal(false)
    setSelectedOrder(null)
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle size={16} />
      case 'In Transit':
        return <Truck size={16} />
      case 'Processing':
        return <Package size={16} />
      case 'Pending':
        return <ShoppingCart size={16} />
      case 'Cancelled':
        return <XCircle size={16} />
      default:
        return <CircleDot size={16} />
    }
  }

  const paymentBadgeClass = (payment) => {
    if (payment === 'Paid') return 'success'
    if (payment === 'Pending') return 'warning'
    return 'danger'
  }

  const orderStatusBadgeClass = (status) => {
    if (status === 'Delivered') return 'success'
    if (status === 'In Transit') return 'info'
    if (status === 'Processing') return 'warning'
    if (status === 'Cancelled') return 'danger'
    return 'info'
  }

  const inProgressCount = orders.filter((o) =>
    ['Processing', 'In Transit', 'Pending'].includes(o.status)
  ).length

  return (
    <div className="management-page fade-in">
      <div className="page-header">
        <div>
          <h1>Orders Management</h1>
          <p>
            Fulfillment queue tied to the same live feed as the header and
            dashboard — IDs use your current month (demo).
          </p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={handleExport}>
            <Download size={18} />
            Export Orders
          </button>
        </div>
      </div>

      <div className="mini-stats">
        <div className="mini-stat-card">
          <div className="mini-stat-value">{orders.length}</div>
          <div className="mini-stat-label">Total Orders</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">
            {orders.filter((o) => o.status === 'Delivered').length}
          </div>
          <div className="mini-stat-label">Delivered</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">{inProgressCount}</div>
          <div className="mini-stat-label">In Progress</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">
            {orders.filter((o) => o.status === 'Cancelled').length}
          </div>
          <div className="mini-stat-label">Cancelled</div>
        </div>
      </div>

      <div className="card filters-card">
        <div className="search-filter-bar">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search orders by ID, customer, or product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-buttons">
            <select
              className="btn btn-outline"
              style={{ cursor: 'pointer', appearance: 'auto' }}
              aria-label="Filter by order status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All statuses</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <strong>{order.id}</strong>
                  </td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td>{order.quantity}</td>
                  <td>
                    <strong>{order.amount}</strong>
                  </td>
                  <td>{order.date}</td>
                  <td>
                    <span
                      className={`badge badge-${paymentBadgeClass(order.paymentStatus)}`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <div className="status-badge">
                      {getStatusIcon(order.status)}
                      <span
                        className={`badge badge-${orderStatusBadgeClass(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="action-btn view-btn"
                      onClick={() => handleViewDetails(order)}
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && liveOrder && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content order-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
          >
            <div className="modal-header">
              <h2 id="order-modal-title">Order Details — {liveOrder.id}</h2>
              <button
                type="button"
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <div className="order-details">
              <div className="detail-section">
                <h3>Customer Information</h3>
                <div className="detail-row">
                  <span className="detail-label">Name:</span>
                  <span className="detail-value">{liveOrder.customer}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{liveOrder.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">{liveOrder.phone}</span>
                </div>
              </div>

              <div className="detail-section">
                <h3>Order Information</h3>
                <div className="detail-row">
                  <span className="detail-label">Product:</span>
                  <span className="detail-value">{liveOrder.product}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Quantity:</span>
                  <span className="detail-value">{liveOrder.quantity}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Amount:</span>
                  <span className="detail-value">
                    <strong>{liveOrder.amount}</strong>
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">{liveOrder.date}</span>
                </div>
              </div>

              <div className="detail-section">
                <h3>Status</h3>
                <div className="input-group">
                  <label htmlFor="order-status-select">Order status</label>
                  <select
                    id="order-status-select"
                    value={draftStatus}
                    onChange={(e) => setDraftStatus(e.target.value)}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="order-payment-select">Payment status</label>
                  <select
                    id="order-payment-select"
                    value={draftPayment}
                    onChange={(e) => setDraftPayment(e.target.value)}
                  >
                    {PAYMENT_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Current (saved):</span>
                  <span className="detail-value">
                    <span
                      className={`badge badge-${orderStatusBadgeClass(liveOrder.status)}`}
                    >
                      {liveOrder.status}
                    </span>{' '}
                    <span
                      className={`badge badge-${paymentBadgeClass(liveOrder.paymentStatus)}`}
                    >
                      {liveOrder.paymentStatus}
                    </span>
                  </span>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleApplyStatus}
                >
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
export default Orders
