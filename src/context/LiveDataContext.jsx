import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

const LiveDataContext = createContext(null)

/** Template rows — id + date assigned at runtime so they always look “this week”. */
const SEED_ORDER_ROWS = [
  {
    customer: 'John Doe',
    product: 'MacBook Pro 16"',
    quantity: 1,
    amount: '$2,399',
    status: 'Delivered',
    paymentStatus: 'Paid',
  },
  {
    customer: 'Jane Smith',
    product: 'iPhone 15 Pro',
    quantity: 2,
    amount: '$1,998',
    status: 'In Transit',
    paymentStatus: 'Paid',
  },
  {
    customer: 'Bob Johnson',
    product: 'AirPods Pro',
    quantity: 3,
    amount: '$747',
    status: 'Processing',
    paymentStatus: 'Paid',
  },
  {
    customer: 'Alice Williams',
    product: 'iPad Air',
    quantity: 1,
    amount: '$599',
    status: 'Pending',
    paymentStatus: 'Pending',
  },
  {
    customer: 'Charlie Brown',
    product: 'Apple Watch Series 9',
    quantity: 1,
    amount: '$399',
    status: 'Cancelled',
    paymentStatus: 'Refunded',
  },
]

const CUSTOMER_DIRECTORY = Object.freeze({
  'John Doe': { email: 'john.doe@northwind.io', phone: '+1 (415) 555-0142' },
  'Jane Smith': { email: 'j.smith@acmeco.com', phone: '+1 (646) 555-0198' },
  'Bob Johnson': { email: 'bob.j@example.com', phone: '+1 (512) 555-0167' },
  'Alice Williams': { email: 'alice.w@example.com', phone: '+1 (206) 555-0134' },
  'Charlie Brown': { email: 'charlie.brown@mail.com', phone: '+1 (303) 555-0189' },
})

function dateDaysAgo(daysAgo) {
  const x = new Date()
  x.setDate(x.getDate() - daysAgo)
  return x.toISOString().slice(0, 10)
}

function formatOrderId(seq) {
  const d = new Date()
  const y = d.getFullYear()
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  return `#ORD-${y}${mo}-${String(seq).padStart(5, '0')}`
}

function lookupContact(name) {
  const known = CUSTOMER_DIRECTORY[name]
  if (known) return { ...known }
  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/^\.+|\.$/g, '') || 'customer'
  const h = [...name].reduce((acc, ch) => ((acc << 5) - acc + ch.charCodeAt(0)) | 0, 0) >>> 0
  const area = String(200 + (h % 700)).padStart(3, '0').slice(0, 3)
  const last4 = String(1000 + (h % 9000)).slice(-4)
  return {
    email: `${slug}@customer.northwind.io`,
    phone: `+1 (${area}) 555-${last4}`,
  }
}

function createSeedOrders() {
  const START_SEQ = 10_400
  return SEED_ORDER_ROWS.map((row, i) => ({
    ...row,
    id: formatOrderId(START_SEQ + i),
    date: dateDaysAgo(i + 1),
    ...lookupContact(row.customer),
  }))
}

const SEED_SALES = [
  { name: 'Jan', sales: 4120, orders: 2380, revenue: 2280 },
  { name: 'Feb', sales: 3050, orders: 1410, revenue: 2190 },
  { name: 'Mar', sales: 3580, orders: 2120, revenue: 2310 },
  { name: 'Apr', sales: 2790, orders: 1650, revenue: 2050 },
  { name: 'May', sales: 1920, orders: 1180, revenue: 2180 },
  { name: 'Jun', sales: 2410, orders: 1520, revenue: 2490 },
  { name: 'Jul', sales: 3520, orders: 2040, revenue: 2120 },
]

const CUSTOMERS = [
  'Priya Nair',
  'Marcus Webb',
  'Elena Vasquez',
  'Chris Okonkwo',
  'Hannah Berg',
  'Dev Shah',
  'Nina Kowalski',
  'Omar Haddad',
]

const PRODUCTS = [
  { name: 'MacBook Pro 16"', min: 1999, max: 2799 },
  { name: 'iPhone 15 Pro', min: 899, max: 1199 },
  { name: 'AirPods Pro', min: 199, max: 279 },
  { name: 'iPad Air', min: 549, max: 699 },
  { name: 'Studio Display', min: 1499, max: 1599 },
  { name: 'Magic Keyboard', min: 279, max: 349 },
]

function formatOrderAmount(cents) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(cents / 100)
}

function todayISO() {
  const d = new Date()
  return d.toISOString().slice(0, 10)
}

/** Status values must match Orders table icons + badges (no "Completed"). */
function randomOrder(nextSeq) {
  const p = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)]
  const priceCents =
    (Math.floor(Math.random() * (p.max - p.min + 1)) + p.min) * 100
  const customer = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)]
  const roll = Math.random()
  let status
  let paymentStatus
  if (roll < 0.45) {
    status = 'Processing'
    paymentStatus = 'Paid'
  } else if (roll < 0.65) {
    status = 'Pending'
    paymentStatus = 'Pending'
  } else if (roll < 0.82) {
    status = 'In Transit'
    paymentStatus = 'Paid'
  } else if (roll < 0.93) {
    status = 'Delivered'
    paymentStatus = 'Paid'
  } else {
    status = 'Cancelled'
    paymentStatus = 'Refunded'
  }

  return {
    id: formatOrderId(nextSeq),
    customer,
    product: p.name,
    quantity: Math.floor(Math.random() * 3) + 1,
    amount: formatOrderAmount(priceCents),
    date: todayISO(),
    status,
    paymentStatus,
    ...lookupContact(customer),
  }
}

function relativeTimeLabel(fromMs, nowMs) {
  const sec = Math.floor((nowMs - fromMs) / 1000)
  if (sec < 10) return 'Just now'
  if (sec < 60) return `${sec}s ago`
  const min = Math.floor(sec / 60)
  if (min < 60) return `${min}m ago`
  const h = Math.floor(min / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

/** Platform total orders ≈ base + number of rows we keep (starts at 1542). */
const ORDER_COUNT_BASE = 1537

export function LiveDataProvider({ children, enabled = true }) {
  const orderSeq = useRef(10_405)
  const [metrics, setMetrics] = useState({
    revenue: 47_842,
    users: 8_156,
    products: 438,
  })
  const [salesSeries, setSalesSeries] = useState(() =>
    SEED_SALES.map((r) => ({ ...r }))
  )
  const [orders, setOrders] = useState(() => createSeedOrders())
  const [notifications, setNotifications] = useState(() => {
    const sampleId = formatOrderId(10_404)
    return [
      {
        id: 'n1',
        type: 'order',
        message: `Checkout completed — ${sampleId} ready to pack`,
        createdAt: Date.now() - 4 * 60 * 1000,
        read: false,
      },
      {
        id: 'n2',
        type: 'stock',
        message: 'SKU warning: iPad Air (64GB) below reorder point (6 units)',
        createdAt: Date.now() - 52 * 60 * 1000,
        read: false,
      },
      {
        id: 'n3',
        type: 'user',
        message: 'New account: elena.vasquez@retail-partners.co (Manager invite sent)',
        createdAt: Date.now() - 2 * 60 * 60 * 1000,
        read: true,
      },
    ]
  })
  const [liveVisitors, setLiveVisitors] = useState(1182)
  const [lastTickAt, setLastTickAt] = useState(() => Date.now())
  const [nowMs, setNowMs] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 5000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const id = setInterval(() => {
      setMetrics((m) => ({
        revenue: Math.max(0, m.revenue + Math.floor(Math.random() * 180) - 70),
        users: m.users + (Math.random() > 0.72 ? 1 : 0),
        products: m.products,
      }))
      setSalesSeries((prev) => {
        const next = prev.map((row) => ({ ...row }))
        const i = next.length - 1
        next[i] = {
          ...next[i],
          sales: Math.max(500, next[i].sales + Math.floor(Math.random() * 80) - 35),
          orders: Math.max(100, next[i].orders + Math.floor(Math.random() * 60) - 25),
          revenue: Math.max(100, next[i].revenue + Math.floor(Math.random() * 50) - 20),
        }
        return next
      })
      setLiveVisitors((v) =>
        Math.max(520, Math.min(2800, v + Math.floor(Math.random() * 140) - 65))
      )
      setLastTickAt(Date.now())
    }, 4000)

    return () => clearInterval(id)
  }, [enabled])

  const orderTimerRef = useRef(null)

  useEffect(() => {
    if (!enabled) return undefined

    const scheduleNext = () => {
      const delay = 12000 + Math.floor(Math.random() * 14000)
      orderTimerRef.current = setTimeout(() => {
        const seq = orderSeq.current++
        const newOrder = randomOrder(seq)
        setOrders((prev) => [newOrder, ...prev].slice(0, 40))
        setMetrics((m) => ({
          ...m,
          revenue: m.revenue + Math.floor(Math.random() * 400) + 50,
        }))
        setNotifications((prev) =>
          [
            {
              id: `live-${Date.now()}`,
              type: 'order',
              message: `New order ${newOrder.id} · ${newOrder.customer} · ${newOrder.amount}`,
              createdAt: Date.now(),
              read: false,
            },
            ...prev,
          ].slice(0, 25)
        )
        scheduleNext()
      }, delay)
    }

    scheduleNext()
    return () => {
      if (orderTimerRef.current) clearTimeout(orderTimerRef.current)
    }
  }, [enabled])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const updateOrder = useCallback((orderId, updates) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, ...updates } : o))
    )
  }, [])

  const displayMetrics = useMemo(
    () => ({
      ...metrics,
      orders: ORDER_COUNT_BASE + orders.length,
    }),
    [metrics, orders.length]
  )

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  )

  const formatRevenue = useCallback((n) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(n)
  }, [])

  const relativeTime = useCallback(
    (createdAt) => relativeTimeLabel(createdAt, nowMs),
    [nowMs]
  )

  const value = useMemo(
    () => ({
      enabled,
      metrics: displayMetrics,
      salesSeries,
      orders,
      notifications,
      unreadCount,
      liveVisitors,
      lastTickAt,
      nowMs,
      formatRevenue,
      markAllNotificationsRead,
      relativeTime,
      updateOrder,
    }),
    [
      enabled,
      displayMetrics,
      salesSeries,
      orders,
      notifications,
      unreadCount,
      liveVisitors,
      lastTickAt,
      nowMs,
      formatRevenue,
      markAllNotificationsRead,
      relativeTime,
      updateOrder,
    ]
  )

  return (
    <LiveDataContext.Provider value={value}>{children}</LiveDataContext.Provider>
  )
}

export function useLiveData() {
  const ctx = useContext(LiveDataContext)
  if (!ctx) {
    throw new Error('useLiveData must be used within LiveDataProvider')
  }
  return ctx
}
