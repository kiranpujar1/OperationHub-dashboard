# Setup Guide

## Quick Start

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages:
- React 18.2
- React Router DOM 6.20
- React DOM 18.2
- Chart.js 4.4
- React-Chartjs-2 5.2
- Lucide React 0.294
- Recharts 2.10
- Vite 5.0
- @vitejs/plugin-react 4.2

### Step 2: Start Development Server

```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Step 3: Login

Use the demo credentials:
- **Email**: admin@company.com
- **Password**: any password

## Development

### Project Structure

```
src/
├── layouts/          # Layout components
├── pages/           # Page components
├── App.jsx          # Main app component
├── main.jsx         # Entry point
└── index.css        # Global styles
```

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation item in `src/layouts/DashboardLayout.jsx`

Example:
```jsx
// In App.jsx
<Route path="/new-page" element={<NewPage />} />

// In DashboardLayout.jsx
{ path: '/new-page', icon: Icon, label: 'New Page' }
```

### Customizing Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #4f46e5;
  --secondary-color: #10b981;
  --danger-color: #ef4444;
  /* ... more colors */
}
```

### Customizing Charts

Charts use Recharts library. Modify chart data and configuration in respective page components.

Example:
```jsx
const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  // ... more data
]
```

## Building for Production

### Step 1: Build the Project

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Step 2: Preview Production Build

```bash
npm run preview
```

### Step 3: Deploy

The `dist/` folder can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

## Configuration

### Vite Configuration

Edit `vite.config.js` to customize:
- Port number
- Build options
- Plugin settings

### Environment Variables

Create `.env` file for environment-specific settings:

```env
VITE_API_URL=your_api_url
VITE_APP_NAME=Your App Name
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

## Connecting to Backend

### Authentication Example

Replace mock authentication in `src/pages/Login.jsx`:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)
  
  try {
    const response = await fetch('YOUR_API_URL/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password
      })
    })
    
    const data = await response.json()
    
    if (data.token) {
      localStorage.setItem('token', data.token)
      onLogin()
      navigate('/dashboard')
    }
  } catch (error) {
    setError('Login failed. Please try again.')
  } finally {
    setLoading(false)
  }
}
```

### API Integration Example

Create an API service file `src/services/api.js`:

```javascript
const API_URL = import.meta.env.VITE_API_URL

const getAuthHeader = () => {
  const token = localStorage.getItem('token')
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
}

export const api = {
  // Users
  getUsers: () => fetch(`${API_URL}/users`, { 
    headers: getAuthHeader() 
  }).then(r => r.json()),
  
  createUser: (data) => fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: getAuthHeader(),
    body: JSON.stringify(data)
  }).then(r => r.json()),
  
  // Products
  getProducts: () => fetch(`${API_URL}/products`, { 
    headers: getAuthHeader() 
  }).then(r => r.json()),
  
  // Orders
  getOrders: () => fetch(`${API_URL}/orders`, { 
    headers: getAuthHeader() 
  }).then(r => r.json()),
}
```

Use in components:
```javascript
import { api } from '../services/api'

const [users, setUsers] = useState([])

useEffect(() => {
  api.getUsers()
    .then(data => setUsers(data))
    .catch(error => console.error(error))
}, [])
```

## Troubleshooting

### Port Already in Use

Change port in `vite.config.js`:
```javascript
server: {
  port: 3001, // Change to any available port
}
```

### Module Not Found

Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

Check Node.js version:
```bash
node --version  # Should be v14 or higher
```

### Charts Not Displaying

Ensure chart dependencies are installed:
```bash
npm install recharts chart.js react-chartjs-2
```

## Best Practices

### Code Organization
- Keep components small and focused
- Use meaningful variable names
- Add comments for complex logic
- Follow consistent naming conventions

### State Management
- Use local state for component-specific data
- Consider Context API for shared state
- Use proper state initialization

### Performance
- Lazy load routes
- Optimize images
- Minimize re-renders
- Use React.memo when appropriate

### Security
- Never commit sensitive data
- Use environment variables
- Validate all inputs
- Sanitize user data
- Implement proper authentication

## Additional Resources

### Documentation
- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Recharts](https://recharts.org)
- [Vite](https://vitejs.dev)

### Icons
- [Lucide Icons](https://lucide.dev)

### Styling
- CSS Variables for theming
- Flexbox and Grid for layouts
- Media queries for responsiveness

## Support

For issues or questions:
1. Check this documentation
2. Review the code comments
3. Check browser console for errors
4. Ensure all dependencies are installed
5. Verify Node.js version compatibility
