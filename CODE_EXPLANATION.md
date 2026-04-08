# File-by-File Code Explanation — Company Admin Dashboard

This document explains **every file** in the project and the important parts of the **code** in each.

---

## 1. Root / config files

### `index.html`

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Company Admin Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- **`<div id="root">`** — The only HTML element React uses. Everything is rendered inside this div.
- **`<script type="module" src="/src/main.jsx">`** — Loads the app entry point as an ES module. Vite serves `main.jsx`, which then mounts React into `#root`.

---

### `package.json`

- **`name`** — Project name.
- **`type": "module"`** — Use ES modules (import/export).
- **`scripts`**:
  - `npm run dev` → runs Vite dev server.
  - `npm run build` → production build.
  - `npm run preview` → preview production build.
- **`dependencies`** — React, React Router, Recharts, Lucide icons, etc.
- **`devDependencies`** — Vite, React plugin, TypeScript types.

---

### `vite.config.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' 

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
```

- **`plugins: [react()]`** — Enables JSX/React (e.g. fast refresh).
- **`server.port: 3000`** — Dev server runs on port 3000.
- **`server.open: true`** — Opens the browser when you run `npm run dev`.

---

## 2. Entry and app shell

### `src/main.jsx`

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- **`createRoot(document.getElementById('root'))`** — Tells React 18 where to mount (the `#root` div).
- **`.render(...)`** — Renders the tree once. StrictMode wraps the app for extra checks in development.
- **`import './index.css'`** — Global styles apply to the whole app.

---

### `src/App.jsx`

**Imports:** React Router (`Router`, `Routes`, `Route`, `Navigate`), `useState`, all page components, layout, and `App.css`.

**State:**

```javascript
const [isAuthenticated, setIsAuthenticated] = useState(
  localStorage.getItem('isAuthenticated') === 'true'
)
```

- On load, login state comes from `localStorage`. If the value is the string `'true'`, user is treated as logged in.

**Handlers:**

- **`handleLogin()`** — `localStorage.setItem('isAuthenticated', 'true')` and `setIsAuthenticated(true)`.
- **`handleLogout()`** — `localStorage.removeItem('isAuthenticated')` and `setIsAuthenticated(false)`.

**Routes:**

- **`/login`** — If authenticated → `<Navigate to="/dashboard" />`. Else → `<Login onLogin={handleLogin} />`.
- **`/register`** — If authenticated → redirect to dashboard. Else → `<Register />`.
- **`path="/*"`** — Catch-all:
  - If authenticated → `<DashboardLayout onLogout={handleLogout}>` with nested `<Routes>` for `/dashboard`, `/users`, `/products`, `/orders`, `/analytics`, `/settings`, and `/` (redirect to `/dashboard`).
  - If not authenticated → `<Navigate to="/login" />`.

So: login/register are public; everything else is behind the layout and only when `isAuthenticated` is true.

---

### `src/App.css`

```css
.app {
  min-height: 100vh;
}
```

- Only one class; ensures the app wrapper can fill the viewport if needed.

---

### `src/index.css`

**Reset and variables:**

- `* { margin: 0; padding: 0; box-sizing: border-box; }` — Consistent box model.
- **`:root`** — CSS variables for colors (`--primary-color`, `--secondary-color`, `--danger-color`, etc.) and text/background. Used across the app for theming.

**Body:** Font stack, anti-aliasing, background and text color from variables.

**Scrollbar:** Custom width and colors for webkit browsers.

**Animations:**

- **`@keyframes fadeIn`** — Opacity 0→1 and slight upward move. Used for `.fade-in`.
- **`@keyframes slideIn`** — Slide from left. Used for `.slide-in`.

**Utility classes:**

- **`.container`** — Max width, centered, horizontal padding.
- **`.btn`** — Base button (padding, radius, flex, gap). Variants: `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-outline` (with hover).
- **`.card`** — White background, radius, padding, shadow and hover.
- **`.input-group`** — Label + input/select/textarea styling; focus uses primary color and ring.
- **`.badge`** — Pill-style labels. Modifiers: `.badge-success`, `.badge-warning`, `.badge-danger`, `.badge-info`.
- **Tables** — `.table-container`, `thead`/`th`/`td`, row hover.
- **Grids** — `.grid`, `.grid-2`, `.grid-3`, `.grid-4` with auto-fit columns.
- **Responsive** — At 768px, grids become single column.

---

## 3. Layout

### `src/layouts/DashboardLayout.jsx`

**Props:** `children` (the current page), `onLogout` (function to call on logout).

**State:**

- `sidebarOpen` — Sidebar expanded (true) or collapsed (false).
- `profileDropdown` — Profile menu open/closed.
- `notificationDropdown` — Notification panel open/closed.

**Refs:** `notificationRef`, `profileRef` — Attached to the notification and profile containers for “click outside” detection.

**useEffect (click outside):**

```javascript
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
```

- Listens to `mousedown` on `document`. If the click is outside the ref element, the corresponding dropdown is closed. Cleanup removes the listener.

**Data:**

- **`menuItems`** — Array of `{ path, icon, label }` for Dashboard, Users, Products, Orders, Analytics, Settings.
- **`isActive(path)`** — Returns `location.pathname === path` to highlight the current page.

**JSX structure:**

- **Sidebar (`<aside>`):**
  - Class `sidebar open` or `sidebar closed` (width 260px vs 80px in CSS).
  - Header with logo and “Admin Panel” (hidden when closed).
  - `menuItems.map` → each item is a `<Link to={path}>` with icon and label (label hidden when closed). Active link gets class `active`.
  - Footer with logout `<button className="nav-item logout-btn" onClick={onLogout}>`.

- **Main content (`<div className="main-content">`):**
  - **Header:** Menu toggle (flips `sidebarOpen`), search bar (UI only), notification button (toggles `notificationDropdown`), notification dropdown (when open) with list and “View All”, profile button (toggles `profileDropdown`), profile dropdown (Profile, Settings, Logout) when open.
  - **Content:** `<main className="page-content">{children}</main>` — The routed page renders here.

---

### `src/layouts/DashboardLayout.css`

- **`.dashboard-layout`** — Flex, full height, light background.
- **Sidebar:** Fixed left, width 260px (80px when `.closed`), flex column, nav and footer. `.nav-item` with hover and `.active` (primary background and right border). When closed, items centered and text hidden.
- **`.main-content`** — `margin-left: 260px` (80px when sibling is `.sidebar.closed`).
- **Header:** Sticky, white, shadow. Search bar, icon buttons, notification badge (absolute), dropdowns (position absolute, shadow, z-index).
- **Notification dropdown:** List, item layout, icon variants (success/warning/info), footer button.
- **Profile:** Avatar (gradient circle), dropdown items, divider.
- **`.page-content`** — Padding and min-height.
- **Media queries:** Smaller search and hide profile text at 1024px; at 768px sidebar off-canvas (transform), no search, reduced padding.

---

## 4. Auth pages

### `src/pages/Login.jsx`

**Props:** `onLogin` (callback from App).

**State:** `formData` (email, password), `error`, `loading`.

**Handlers:**

- **`handleChange(e)`** — `setFormData({ ...formData, [e.target.name]: e.target.value })` and `setError('')`. Keeps inputs controlled.
- **`handleSubmit(e)`** — `e.preventDefault()`, `setLoading(true)`, `setError('')`, then `setTimeout` 1s. Inside timeout: if email and password are non-empty, call `onLogin()` and `navigate('/dashboard')`; else `setError('Please enter valid credentials')`. Always `setLoading(false)`.

**JSX:** Full-screen gradient container, floating shapes (decorative), centered card with logo, title, conditional error div, form (email, password, remember me, forgot link), submit button (disabled when loading), link to register, demo credentials box.

---

### `src/pages/Register.jsx`

**State:** `formData` (name, email, password, confirmPassword), `error`, `loading`.

**Handlers:**

- **`handleChange(e)`** — Same pattern as Login: update `formData` by field name and clear error.
- **`handleSubmit(e)`** — Validates: password vs confirmPassword, password length ≥ 6. Then `setTimeout` 1s and `navigate('/login')`, `setLoading(false)`. No real API; just redirects to login.

**JSX:** Same layout as Login (background, card). Form has name, email, password, confirm password, terms checkbox, submit button, link to login.

---

### `src/pages/Auth.css`

- **`.auth-container`** — Full viewport, flex center, gradient background, overflow hidden.
- **`.auth-shape`** — Circles with blur, different sizes/positions; `.shape-1`, `.shape-2`, `.shape-3` use `animation: float` (vertical movement).
- **`.auth-card`** — White, rounded, padding, shadow, z-index so it’s above shapes.
- **Form:** Labels with icons, input focus ring. `.auth-options` (remember/forgot), `.btn-full`, `.auth-footer`, `.auth-link`. `.alert-error` for errors. `.demo-credentials` green box.
- **Responsive:** Smaller padding and title on small screens; options stack.

---

## 5. Dashboard page

### `src/pages/Dashboard.jsx`

**State:** `statDropdown` — Index of the stat card whose “three dots” menu is open, or `null`.

**useEffect (click outside stat menu):**

```javascript
useEffect(() => {
  const handleClickOutside = (event) => {
    const isClickInsideDropdown = event.target.closest('.stat-menu-container')
    if (!isClickInsideDropdown) setStatDropdown(null)
  }
  if (statDropdown !== null) {
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }
}, [statDropdown])
```

- Only runs when a menu is open. Closes menu if click is outside `.stat-menu-container`.

**Data (all in component):**

- **`statsCards`** — Four objects: title, value, change, trend (up/down), icon, color.
- **`salesData`** — Array of `{ name, sales, orders, revenue }` for charts.
- **`categoryData`** — `{ name, value, color }` for pie chart.
- **`recentOrders`** — Order id, customer, product, amount, status.
- **`topProducts`** — Name, sales, revenue.

**JSX:**

- Page header (title, subtitle, “Download Report” button).
- **Stats grid:** `statsCards.map` → each card has icon, “three dots” button (toggles `statDropdown` to that index or null), conditional dropdown (View Details, Export Data, View Report), then title, value, change badge, “vs last month.”
- **Charts:** Two cards in a grid: (1) LineChart (sales, revenue) with ResponsiveContainer and (2) PieChart (categoryData with Cell colors). Then full-width BarChart (orders, revenue).
- **Bottom grid:** “Recent Orders” table (recentOrders) with status badges; “Top Products” list with rank, name, sales, revenue.

---

### `src/pages/Dashboard.css`

- **`.dashboard-page`** — Max width, centered.
- **`.page-header`** — Flex space-between; title and paragraph styles.
- **`.stats-grid`** — CSS grid, auto-fit min 250px. Stat card: header (icon + menu container), dropdown (absolute, shadow), content (value row, change badge up/down, description).
- **`.charts-grid`** — Auto-fit min 400px. Card header, period select, legend. Bottom grid same idea.
- **`.products-list`** — Vertical list; product item (rank badge, name, sales, revenue) with hover.
- **Responsive:** Single column for stats/charts/bottom grid and stacked header on small screens.

---

## 6. Users page

### `src/pages/Users.jsx`

**State:** `searchTerm`, `showModal`, `selectedUser`, `users` (array of user objects with id, name, email, phone, role, status, location, joinDate).

**Handlers:**

- **`handleDelete(id)`** — `window.confirm` then `setUsers(users.filter(user => user.id !== id))`.
- **`handleEdit(user)`** — `setSelectedUser(user)` and `setShowModal(true)`.
- **`handleAddNew()`** — `setSelectedUser(null)` and `setShowModal(true)`.

**Derived:** `filteredUsers = users.filter` by name or email containing `searchTerm` (case-insensitive).

**JSX:** Page header and actions (Export, Add User). Mini stat cards (total, active, admins, managers). Search/filter bar (controlled input). Table of `filteredUsers` (avatar from first letter, name, email, phone, role badge, location, join date, status badge, Edit/Delete buttons). Modal when `showModal`: overlay (click closes), content (click stopPropagation), title (Edit vs Add), form with defaults from `selectedUser`, Cancel and Submit.

---

## 7. Products page

### `src/pages/Products.jsx`

**State:** `searchTerm`, `showModal`, `selectedProduct`, `products` (id, name, category, price, stock, sales, rating, status).

**Handlers:** Same pattern as Users: `handleDelete(id)`, `handleEdit(product)`, `handleAddNew()`.

**Derived:**

- `filteredProducts` — Filter by name or category.
- `totalValue` — `products.reduce` using parsed price × stock (for inventory value display).

**JSX:** Header and Add Product. Mini stats (total, in stock, low stock, inventory value). Search bar. Table: product cell (icon + name), category, price, stock indicator (class by high/low/out), sales, rating (star + number), status badge, Edit/Delete. Modal: same overlay pattern; form with name, category select, price, stock, description textarea; Cancel and Submit. Edit uses `defaultValue={selectedProduct?.name}` etc.

---

## 8. Orders page

### `src/pages/Orders.jsx`

**State:** `searchTerm`, `selectedOrder`, `showModal`. **Data:** `orders` array (not in useState; static list) with id, customer, product, quantity, amount, date, status, paymentStatus.

**Handlers:** `handleViewDetails(order)` — `setSelectedOrder(order)` and `setShowModal(true)`.

**Derived:** `filteredOrders` — Filter by id, customer, or product.

**Helper:** `getStatusIcon(status)` — Returns Lucide icon (CheckCircle, Truck, Package, ShoppingCart, XCircle) by status.

**JSX:** Header and Export. Mini stats (total, delivered, in progress, cancelled). Search bar. Table with status icon + badge and “View” button. Modal when `showModal && selectedOrder`: order details in sections (Customer, Order, Status), Close and “Update Status” buttons. No state update on “Update Status”; UI only.

---

## 9. Analytics page

### `src/pages/Analytics.jsx`

**Data (all local):** `visitorData`, `conversionData`, `trafficSources`, `topPages`, `performanceMetrics` (title, value, change, trend, icon, color).

**JSX:** Header and date range select. Four metric cards (icon, title, value, change with trend). “Visitor Trends” — AreaChart with gradients (visitors, pageViews). Grid: BarChart (conversions) and “Traffic Sources” (progress bars from `trafficSources`). Table “Top Performing Pages” (rank, path, views, avg time, bounce rate, performance bar). No state for filters; select is presentational.

---

### `src/pages/Analytics.css`

- **`.analytics-page`** — Max width, centered.
- **`.metrics-grid`** — Grid of metric cards (icon + content, value row, change badge).
- **`.traffic-sources`** — Rows: indicator dot, name, percentage, bar (`.traffic-fill` width from data).
- **`.page-cell`** — Rank badge + path in `<code>`. **`.performance-bar`** / **`.performance-fill`** — Horizontal bar; fill width and color from bounce rate.
- **Responsive:** Single column metrics and analytics grid; traffic and page path adapt.

---

## 10. Settings page

### `src/pages/Settings.jsx`

**State:**

- `activeTab` — Which tab is selected ('profile', 'security', 'notifications', 'appearance', 'preferences').
- `formData` — name, email, phone, location, bio, currentPassword, newPassword, confirmPassword.
- `notifications` — Object of booleans: emailNotifications, pushNotifications, orderUpdates, weeklyReports, promotions.

**Data:** `tabs` array (id, label, icon).

**Handlers:**

- **`handleInputChange(e)`** — `setFormData({ ...formData, [e.target.name]: e.target.value })`.
- **`handleNotificationChange(key)`** — Toggle that key in `notifications`.
- **`handleSubmit(e)`** — `e.preventDefault()` and `alert('Settings saved successfully!')`. No persistence.

**JSX:** Page header. Container: sidebar of tab buttons (active class), then content card. Content switches on `activeTab`:

- **profile:** Section header, profile picture block, form grid (name, email, phone, location), bio textarea, Save/Cancel.
- **security:** Password inputs, security info box, Update Password, 2FA section with button.
- **notifications:** List of notification items; each has label + custom toggle (checkbox + `.toggle-slider`).
- **appearance:** Theme options (Light/Dark/Auto) with preview divs.
- **preferences:** Language, timezone, date format selects and Save.

---

### `src/pages/Settings.css`

- **`.settings-container`** — Grid: 280px tabs column, 1fr content.
- **`.settings-tab`** — Border, padding; hover and `.active` (primary background).
- **`.profile-picture-section`** — Avatar circle + buttons. **`.form-grid`** — Two columns.
- **`.security-info`** — Blue info box. **`.two-factor-section`** — Separated section.
- **`.notification-item`** — Row with label and toggle. **`.toggle-switch`** — Hidden checkbox + sliding pill (`.toggle-slider` and `:before` for the knob); checked state moves knob and changes color.
- **`.theme-options`** — Grid of theme cards; `.theme-preview` variants (light/dark/auto gradients).
- **Responsive:** Single column layout; tabs become horizontal scroll; form and buttons stack.

---

## 11. Shared management styles

### `src/pages/Management.css`

Used by Users, Products, and Orders.

- **`.management-page`** — Max width, centered.
- **Mini stats** — Grid of small stat cards (value + label).
- **Search/filter bar** — `.search-box` (focus-within border), filter buttons.
- **Table cells:** `.user-cell` (avatar + name/email), `.user-avatar` (gradient, first letter), `.contact-cell`, `.location-cell`, `.product-cell`, `.product-image`, `.stock-indicator` (high/low/out colors), `.rating`, `.status-badge`.
- **Action buttons:** `.action-btn`, `.edit-btn`, `.delete-btn`, `.view-btn` (colors and hover).
- **Modal:** `.modal-overlay` (fixed full screen, semi-transparent, z-index 2000), `.modal-content` (white, rounded, scroll), `.modal-header`, `.close-btn`, `.modal-form`, `.modal-actions`. **`.order-modal`** slightly wider. **Order details:** `.detail-section`, `.detail-row`, `.detail-label`, `.detail-value`.
- **Header actions** — Flex gap for buttons.
- **Responsive:** Stacked header, full-width buttons, 2-column mini stats, modal margin, detail rows column on small screens.

---

## Summary

| File | Role |
|------|------|
| `index.html` | HTML shell and `#root`; loads `main.jsx`. |
| `package.json` | Project metadata and scripts; dependencies. |
| `vite.config.js` | Vite + React plugin; dev server port and open. |
| `src/main.jsx` | Mounts React app into `#root`; imports global CSS. |
| `src/App.jsx` | Auth state, login/logout, Router and Routes (public vs protected). |
| `src/App.css` | Minimal app wrapper style. |
| `src/index.css` | Reset, variables, animations, buttons, cards, forms, badges, tables, grids. |
| `src/layouts/DashboardLayout.jsx` | Sidebar (nav + logout), header (search, notifications, profile), `{children}`; dropdowns and click-outside. |
| `src/layouts/DashboardLayout.css` | Layout, sidebar, header, dropdowns, responsive. |
| `src/pages/Login.jsx` | Login form; on success calls `onLogin` and navigates to dashboard. |
| `src/pages/Register.jsx` | Register form; validation then redirect to login. |
| `src/pages/Auth.css` | Auth layout, card, form, alerts, demo box. |
| `src/pages/Dashboard.jsx` | Stat cards with menus, Recharts (line/pie/bar), recent orders and top products. |
| `src/pages/Dashboard.css` | Dashboard grids, stat cards, charts, tables, products list. |
| `src/pages/Users.jsx` | User list, search, CRUD modals (add/edit); delete with confirm. |
| `src/pages/Products.jsx` | Product list, search, CRUD modals; inventory value. |
| `src/pages/Orders.jsx` | Order list, search, view-details modal; status icons. |
| `src/pages/Management.css` | Shared styles for Users/Products/Orders (tables, modals, actions). |
| `src/pages/Analytics.jsx` | Metrics, AreaChart, BarChart, traffic bars, top pages table. |
| `src/pages/Analytics.css` | Analytics layout, metrics, traffic, top pages. |
| `src/pages/Settings.jsx` | Tabs; profile, security, notifications, appearance, preferences. |
| `src/pages/Settings.css` | Settings layout, tabs, forms, toggles, theme previews. |

All page data is either local state or constants; no API calls. Auth is simulated with `localStorage` and redirects. Forms in modals use `defaultValue` for edit; submit handlers do not yet persist to state/API except where noted (e.g. delete in Users/Products).
