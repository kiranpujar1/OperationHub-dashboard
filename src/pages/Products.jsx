import { useState, useEffect, useRef } from 'react'
import {
  Search,
  Edit,
  Trash2,
  Package,
  Download,
  Star,
} from 'lucide-react'
import { downloadCsv } from '../utils/exportCsv'
import './Management.css'

const CATEGORIES = ['Electronics', 'Clothing', 'Food', 'Books']

const emptyForm = {
  name: '',
  category: 'Electronics',
  price: '',
  stock: '',
  description: '',
}

function deriveStatus(stock) {
  if (stock === 0) return 'Out of Stock'
  if (stock <= 10) return 'Low Stock'
  return 'In Stock'
}

function normalizePrice(raw) {
  const s = String(raw ?? '').trim()
  if (!s) return '$0'
  if (s.startsWith('$')) return s
  const n = Number(s.replace(/,/g, ''))
  if (Number.isFinite(n)) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(n)
  }
  return s.startsWith('$') ? s : `$${s}`
}

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const nextIdRef = useRef(6)

  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'MacBook Pro 16"',
      category: 'Electronics',
      price: '$2,399',
      stock: 45,
      sales: 234,
      rating: 4.8,
      status: 'In Stock',
    },
    {
      id: 2,
      name: 'iPhone 14 Pro',
      category: 'Electronics',
      price: '$999',
      stock: 120,
      sales: 456,
      rating: 4.9,
      status: 'In Stock',
    },
    {
      id: 3,
      name: 'AirPods Pro',
      category: 'Electronics',
      price: '$249',
      stock: 200,
      sales: 789,
      rating: 4.7,
      status: 'In Stock',
    },
    {
      id: 4,
      name: 'iPad Air',
      category: 'Electronics',
      price: '$599',
      stock: 5,
      sales: 345,
      rating: 4.6,
      status: 'Low Stock',
    },
    {
      id: 5,
      name: 'Apple Watch Series 8',
      category: 'Electronics',
      price: '$399',
      stock: 0,
      sales: 267,
      rating: 4.8,
      status: 'Out of Stock',
    },
  ])

  useEffect(() => {
    if (!showModal) return
    if (selectedProduct) {
      setForm({
        name: selectedProduct.name,
        category: selectedProduct.category,
        price: selectedProduct.price,
        stock: String(selectedProduct.stock),
        description: selectedProduct.description ?? '',
      })
    } else {
      setForm(emptyForm)
    }
  }, [showModal, selectedProduct])

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts((prev) => prev.filter((product) => product.id !== id))
    }
  }

  const handleEdit = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  const handleAddNew = () => {
    setSelectedProduct(null)
    setShowModal(true)
  }

  const handleExport = () => {
    downloadCsv(
      'products-export.csv',
      [
        { key: 'name', header: 'Product' },
        { key: 'category', header: 'Category' },
        { key: 'price', header: 'Price' },
        { key: 'stock', header: 'Stock' },
        { key: 'sales', header: 'Sales' },
        { key: 'rating', header: 'Rating' },
        { key: 'status', header: 'Status' },
      ],
      products
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    if (!name) return
    const stock = Math.max(0, Math.floor(Number(form.stock) || 0))
    const payload = {
      name,
      category: form.category,
      price: normalizePrice(form.price),
      stock,
      sales: selectedProduct?.sales ?? 0,
      rating: selectedProduct?.rating ?? 4.5,
      status: deriveStatus(stock),
      description: form.description.trim(),
    }
    if (selectedProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === selectedProduct.id ? { ...p, ...payload } : p
        )
      )
    } else {
      const id = nextIdRef.current++
      setProducts((prev) => [...prev, { id, ...payload }])
    }
    setShowModal(false)
    setSelectedProduct(null)
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCat =
      categoryFilter === 'all' || product.category === categoryFilter
    return matchesSearch && matchesCat
  })

  const totalValue = products.reduce(
    (sum, p) =>
      sum +
      parseInt(String(p.price).replace(/[$,]/g, ''), 10) * (p.stock || 0),
    0
  )

  return (
    <div className="management-page fade-in">
      <div className="page-header">
        <div>
          <h1>Products Management</h1>
          <p>Manage your product inventory and pricing</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={handleExport}>
            <Download size={18} />
            Export
          </button>
          <button className="btn btn-primary" onClick={handleAddNew}>
            <Package size={18} />
            Add Product
          </button>
        </div>
      </div>

      <div className="mini-stats">
        <div className="mini-stat-card">
          <div className="mini-stat-value">{products.length}</div>
          <div className="mini-stat-label">Total Products</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">
            {products.filter((p) => p.status === 'In Stock').length}
          </div>
          <div className="mini-stat-label">In Stock</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">
            {products.filter((p) => p.status === 'Low Stock').length}
          </div>
          <div className="mini-stat-label">Low Stock</div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-value">${(totalValue / 1000).toFixed(0)}K</div>
          <div className="mini-stat-label">Inventory Value</div>
        </div>
      </div>

      <div className="card filters-card">
        <div className="search-filter-bar">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search products by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-buttons">
            <select
              id="product-category-filter"
              className="btn btn-outline"
              style={{ cursor: 'pointer', appearance: 'auto' }}
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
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
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Sales</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-cell">
                      <div className="product-image">
                        <Package size={20} />
                      </div>
                      <strong>{product.name}</strong>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td>
                    <strong>{product.price}</strong>
                  </td>
                  <td>
                    <span
                      className={`stock-indicator ${
                        product.stock > 50
                          ? 'high'
                          : product.stock > 0
                            ? 'low'
                            : 'out'
                      }`}
                    >
                      {product.stock} units
                    </span>
                  </td>
                  <td>{product.sales}</td>
                  <td>
                    <div className="rating">
                      <Star size={14} fill="#f59e0b" color="#f59e0b" />
                      {product.rating}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge badge-${
                        product.status === 'In Stock'
                          ? 'success'
                          : product.status === 'Low Stock'
                            ? 'warning'
                            : 'danger'
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="action-btn edit-btn"
                        onClick={() => handleEdit(product)}
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        type="button"
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(product.id)}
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
            aria-labelledby="product-modal-title"
          >
            <div className="modal-header">
              <h2 id="product-modal-title">
                {selectedProduct ? 'Edit Product' : 'Add New Product'}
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
                <label htmlFor="product-name">Product Name</label>
                <input
                  id="product-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Enter product name"
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="product-category">Category</label>
                <select
                  id="product-category"
                  value={form.category}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, category: e.target.value }))
                  }
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="input-group">
                <label htmlFor="product-price">Price</label>
                <input
                  id="product-price"
                  type="text"
                  value={form.price}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, price: e.target.value }))
                  }
                  placeholder="$0.00"
                />
              </div>
              <div className="input-group">
                <label htmlFor="product-stock">Stock Quantity</label>
                <input
                  id="product-stock"
                  type="number"
                  min={0}
                  step={1}
                  value={form.stock}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, stock: e.target.value }))
                  }
                  placeholder="0"
                />
              </div>
              <div className="input-group">
                <label htmlFor="product-desc">Description</label>
                <textarea
                  id="product-desc"
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  placeholder="Enter product description"
                />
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
                  {selectedProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Products
