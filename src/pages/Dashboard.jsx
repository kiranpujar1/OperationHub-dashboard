import { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { downloadCsv } from '../utils/exportCsv'
import { useLiveData } from '../context/LiveDataContext'
import { 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  ArrowUp,
  ArrowDown,
  MoreVertical
} from 'lucide-react'
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts'
import './Dashboard.css'

const Dashboard = () => {
  const [statDropdown, setStatDropdown] = useState(null)
  const { metrics, salesSeries, orders, formatRevenue, lastTickAt } = useLiveData()

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isClickInsideDropdown = event.target.closest('.stat-menu-container')
      if (!isClickInsideDropdown) {
        setStatDropdown(null)
      }
    }

    if (statDropdown !== null) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [statDropdown])

  const statsCards = useMemo(
    () => [
      {
        title: 'Total Revenue',
        value: formatRevenue(metrics.revenue),
        change: '+12.5%',
        trend: 'up',
        icon: DollarSign,
        color: '#10b981',
      },
      {
        title: 'Total Users',
        value: metrics.users.toLocaleString(),
        change: '+5.2%',
        trend: 'up',
        icon: Users,
        color: '#3b82f6',
      },
      {
        title: 'Total Orders',
        value: metrics.orders.toLocaleString(),
        change: '+8.1%',
        trend: 'up',
        icon: ShoppingCart,
        color: '#f59e0b',
      },
      {
        title: 'Total Products',
        value: metrics.products.toLocaleString(),
        change: '-2.4%',
        trend: 'down',
        icon: Package,
        color: '#ef4444',
      },
    ],
    [metrics, formatRevenue]
  )

  const salesData = salesSeries

  const categoryData = useMemo(() => {
    const base = [
      { name: 'Electronics', value: 400, color: '#4f46e5' },
      { name: 'Clothing', value: 300, color: '#10b981' },
      { name: 'Food', value: 200, color: '#f59e0b' },
      { name: 'Books', value: 100, color: '#ef4444' },
    ]
    const phase = lastTickAt / 8500
    return base.map((c, i) => ({
      ...c,
      value: Math.max(
        48,
        c.value + Math.round(Math.sin(phase + i * 0.7) * 18)
      ),
    }))
  }, [lastTickAt])

  const recentOrders = useMemo(
    () =>
      orders.slice(0, 5).map((o) => ({
        id: o.id,
        customer: o.customer,
        product: o.product,
        amount: o.amount,
        status: o.status,
      })),
    [orders]
  )

  const greetingLine = useMemo(() => {
    const now = new Date()
    const h = now.getHours()
    const salute =
      h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
    const longDate = now.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
    return `${salute}, Kiran Pujar · ${longDate}`
  }, [lastTickAt])

  const liveHint = useMemo(() => {
    const t = new Date(lastTickAt)
    return `Figures refresh on a short interval (demo) · last sync ${t.toLocaleTimeString()}`
  }, [lastTickAt])

  const topProducts = useMemo(() => {
    const fmt = (n) =>
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(n)
    return [
      { name: 'MacBook Pro 16"', sales: 234, revenue: fmt(561_666) },
      { name: 'iPhone 15 Pro', sales: 441, revenue: fmt(441_459) },
      { name: 'AirPods Pro', sales: 782, revenue: fmt(194_718) },
      { name: 'iPad Air', sales: 338, revenue: fmt(202_562) },
    ]
  }, [])

  const recentStatusClass = (status) => {
    switch (status) {
      case 'Delivered':
        return 'success'
      case 'Processing':
        return 'warning'
      case 'In Transit':
        return 'info'
      case 'Pending':
        return 'info'
      case 'Cancelled':
        return 'danger'
      default:
        return 'info'
    }
  }

  const statDetailPaths = ['/analytics', '/users', '/orders', '/products']

  const handleDownloadReport = () => {
    downloadCsv(
      'dashboard-report.csv',
      [
        { key: 'metric', header: 'Metric' },
        { key: 'value', header: 'Value' },
      ],
      [
        { metric: 'Total Revenue', value: formatRevenue(metrics.revenue) },
        { metric: 'Total Users', value: String(metrics.users) },
        { metric: 'Total Orders', value: String(metrics.orders) },
        { metric: 'Total Products', value: String(metrics.products) },
      ]
    )
    downloadCsv(
      'dashboard-recent-orders.csv',
      [
        { key: 'id', header: 'Order ID' },
        { key: 'customer', header: 'Customer' },
        { key: 'product', header: 'Product' },
        { key: 'amount', header: 'Amount' },
        { key: 'status', header: 'Status' },
      ],
      recentOrders
    )
  }

  const exportStatCard = (title, value) => {
    downloadCsv(
      `dashboard-${title.toLowerCase().replace(/\s+/g, '-')}.csv`,
      [
        { key: 'metric', header: 'Metric' },
        { key: 'value', header: 'Value' },
      ],
      [{ metric: title, value: String(value) }]
    )
    setStatDropdown(null)
  }

  return (
    <div className="dashboard-page fade-in">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="dashboard-greeting">{greetingLine}</p>
          <p>Revenue, orders, and catalog snapshot — same numbers power Analytics &amp; Orders.</p>
          <p className="live-hint" role="status">{liveHint}</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleDownloadReport}
        >
          Download Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {statsCards.map((stat, index) => (
          <div key={index} className="stat-card card">
            <div className="stat-header">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon size={24} color={stat.color} />
              </div>
              <div className="stat-menu-container">
                <button 
                  className="icon-btn"
                  onClick={() => setStatDropdown(statDropdown === index ? null : index)}
                >
                  <MoreVertical size={18} />
                </button>
                {statDropdown === index && (
                  <div className="stat-dropdown">
                    <Link
                      to={statDetailPaths[index] ?? '/dashboard'}
                      className="stat-dropdown-item"
                      onClick={() => setStatDropdown(null)}
                    >
                      <TrendingUp size={14} />
                      View Details
                    </Link>
                    <button
                      type="button"
                      className="stat-dropdown-item"
                      onClick={() => exportStatCard(stat.title, stat.value)}
                    >
                      <Package size={14} />
                      Export Data
                    </button>
                    <button
                      type="button"
                      className="stat-dropdown-item"
                      onClick={() => {
                        handleDownloadReport()
                        setStatDropdown(null)
                      }}
                    >
                      <ShoppingCart size={14} />
                      Full report
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="stat-content">
              <h3>{stat.title}</h3>
              <div className="stat-value-row">
                <span className="stat-value">{stat.value}</span>
                <span className={`stat-change ${stat.trend}`}>
                  {stat.trend === 'up' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                  {stat.change}
                </span>
              </div>
              <p className="stat-description">vs last month</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Sales Overview */}
        <div className="chart-card card">
          <div className="card-header">
            <h2>Sales Overview</h2>
            <select className="period-select">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#4f46e5" 
                strokeWidth={2}
                dot={{ fill: '#4f46e5', r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="chart-card card">
          <div className="card-header">
            <h2>Category Distribution</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Revenue */}
      <div className="chart-card card">
        <div className="card-header">
          <h2>Monthly Revenue</h2>
          <div className="chart-legend">
            <span className="legend-item">
              <span className="legend-dot" style={{ backgroundColor: '#4f46e5' }}></span>
              Orders
            </span>
            <span className="legend-item">
              <span className="legend-dot" style={{ backgroundColor: '#10b981' }}></span>
              Revenue
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Bar dataKey="orders" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Section */}
      <div className="bottom-grid">
        {/* Recent Orders */}
        <div className="card">
          <div className="card-header">
            <h2>Recent Orders</h2>
            <Link to="/orders" className="view-all">View All</Link>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td><strong>{order.id}</strong></td>
                    <td>{order.customer}</td>
                    <td>{order.product}</td>
                    <td><strong>{order.amount}</strong></td>
                    <td>
                      <span
                        className={`badge badge-${recentStatusClass(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="card">
          <div className="card-header">
            <h2>Top Products</h2>
            <a href="#" className="view-all">View All</a>
          </div>
          <div className="products-list">
            {topProducts.map((product, index) => (
              <div key={index} className="product-item">
                <div className="product-info">
                  <div className="product-rank">#{index + 1}</div>
                  <div>
                    <div className="product-name">{product.name}</div>
                    <div className="product-sales">{product.sales} sales</div>
                  </div>
                </div>
                <div className="product-revenue">{product.revenue}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
