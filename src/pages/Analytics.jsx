import { useMemo } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Eye,
  Clock
} from 'lucide-react'
import { useLiveData } from '../context/LiveDataContext'
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts'
import './Analytics.css'

const Analytics = () => {
  const { liveVisitors } = useLiveData()

  const visitorData = useMemo(() => {
    const rows = []
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const label = d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      })
      const visitors = 1180 + (6 - i) * 210 + i * 28
      const pageViews = Math.round(visitors * (2.75 + i * 0.04))
      const bounceRate = 46 - Math.min(6, i + (i % 3))
      rows.push({ date: label, visitors, pageViews, bounceRate })
    }
    return rows
  }, [])

  const conversionData = [
    { month: 'Jan', conversions: 340, revenue: 12000 },
    { month: 'Feb', conversions: 420, revenue: 15000 },
    { month: 'Mar', conversions: 380, revenue: 13500 },
    { month: 'Apr', conversions: 510, revenue: 18000 },
    { month: 'May', conversions: 650, revenue: 22000 },
    { month: 'Jun', conversions: 720, revenue: 25000 }
  ]

  const trafficSources = [
    { source: 'Organic Search', visitors: 45, color: '#4f46e5' },
    { source: 'Direct', visitors: 25, color: '#10b981' },
    { source: 'Social Media', visitors: 20, color: '#f59e0b' },
    { source: 'Referral', visitors: 10, color: '#ef4444' }
  ]

  const topPages = [
    { page: '/catalog/macbook-pro-16', views: 12_543, avgTime: '4:32', bounceRate: '32%' },
    { page: '/catalog/iphone-15-pro', views: 9876, avgTime: '3:45', bounceRate: '38%' },
    { page: '/workspace/overview', views: 8234, avgTime: '5:12', bounceRate: '28%' },
    { page: '/catalog/airpods-pro-2', views: 7456, avgTime: '2:58', bounceRate: '42%' },
    { page: '/checkout/shipping', views: 6543, avgTime: '6:20', bounceRate: '25%' },
  ]

  const performanceMetrics = useMemo(() => [
    { 
      title: 'Visitors now (live)',
      value: liveVisitors.toLocaleString(),
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: '#4f46e5'
    },
    { 
      title: 'Page Views',
      value: '128.4K',
      change: '+8.2%',
      trend: 'up',
      icon: Eye,
      color: '#10b981'
    },
    { 
      title: 'Avg. Session',
      value: '4m 32s',
      change: '-2.1%',
      trend: 'down',
      icon: Clock,
      color: '#f59e0b'
    },
    { 
      title: 'Conversion Rate',
      value: '3.24%',
      change: '+5.8%',
      trend: 'up',
      icon: TrendingUp,
      color: '#8b5cf6'
    }
  ], [liveVisitors])

  return (
    <div className="analytics-page fade-in">
      <div className="page-header">
        <div>
          <h1>Analytics</h1>
          <p>
            Traffic and conversion trends — visitor series uses the last 7 days
            ending today (demo).
          </p>
        </div>
        <div className="date-range-selector">
          <select className="period-select">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="metrics-grid">
        {performanceMetrics.map((metric, index) => (
          <div key={index} className="metric-card card">
            <div className="metric-icon" style={{ backgroundColor: `${metric.color}15` }}>
              <metric.icon size={24} color={metric.color} />
            </div>
            <div className="metric-content">
              <p className="metric-title">{metric.title}</p>
              <div className="metric-value-row">
                <h2 className="metric-value">{metric.value}</h2>
                <span className={`metric-change ${metric.trend}`}>
                  {metric.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {metric.change}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Visitor Trends */}
      <div className="card chart-card">
        <div className="card-header">
          <h2>Visitor Trends</h2>
          <div className="chart-legend">
            <span className="legend-item">
              <span className="legend-dot" style={{ backgroundColor: '#4f46e5' }}></span>
              Visitors
            </span>
            <span className="legend-item">
              <span className="legend-dot" style={{ backgroundColor: '#10b981' }}></span>
              Page Views
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={visitorData}>
            <defs>
              <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Area 
              type="monotone" 
              dataKey="visitors" 
              stroke="#4f46e5" 
              fillOpacity={1} 
              fill="url(#colorVisitors)"
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="pageViews" 
              stroke="#10b981" 
              fillOpacity={1} 
              fill="url(#colorPageViews)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="analytics-grid">
        {/* Conversion Trends */}
        <div className="card chart-card">
          <div className="card-header">
            <h2>Conversion & Revenue</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="conversions" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources */}
        <div className="card">
          <div className="card-header">
            <h2>Traffic Sources</h2>
          </div>
          <div className="traffic-sources">
            {trafficSources.map((source, index) => (
              <div key={index} className="traffic-item">
                <div className="traffic-info">
                  <div 
                    className="traffic-indicator" 
                    style={{ backgroundColor: source.color }}
                  ></div>
                  <span className="traffic-name">{source.source}</span>
                </div>
                <div className="traffic-stats">
                  <span className="traffic-percentage">{source.visitors}%</span>
                  <div className="traffic-bar">
                    <div 
                      className="traffic-fill" 
                      style={{ 
                        width: `${source.visitors}%`, 
                        backgroundColor: source.color 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Pages */}
      <div className="card">
        <div className="card-header">
          <h2>Top Performing Pages</h2>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Page</th>
                <th>Views</th>
                <th>Avg. Time</th>
                <th>Bounce Rate</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((page, index) => (
                <tr key={index}>
                  <td>
                    <div className="page-cell">
                      <span className="page-rank">#{index + 1}</span>
                      <code className="page-path">{page.page}</code>
                    </div>
                  </td>
                  <td><strong>{page.views.toLocaleString()}</strong></td>
                  <td>{page.avgTime}</td>
                  <td>{page.bounceRate}</td>
                  <td>
                    <div className="performance-bar">
                      <div 
                        className="performance-fill"
                        style={{ 
                          width: `${100 - parseInt(page.bounceRate)}%`,
                          backgroundColor: parseInt(page.bounceRate) < 35 ? '#10b981' : 
                            parseInt(page.bounceRate) < 45 ? '#f59e0b' : '#ef4444'
                        }}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}          
export default Analytics
