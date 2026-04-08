# Operations Hub

A professional business workspace built with React (Vite): dashboards, teams, catalog, orders, analytics, and settings—without the “admin panel” label.

## 🚀 Features

### Authentication
- **Login & Registration**: Secure authentication system with form validation
- **Protected Routes**: Access control for authenticated users only
- **Session Management**: Persistent login sessions

### Dashboard
- **Real-time Statistics**: Display key business metrics with beautiful stat cards
- **Interactive Charts**: Visualize data with multiple chart types (Line, Bar, Pie, Area)
- **Recent Activity**: Quick view of recent orders and top products
- **Responsive Design**: Works seamlessly on all device sizes

### Management Pages

#### Users Management
- View and manage all users
- Add, edit, and delete user accounts
- Filter and search functionality
- Role-based user management (Admin, Manager, User)
- User status tracking (Active/Inactive)

#### Products Management
- Complete product inventory control
- Real-time stock tracking
- Product categorization
- Price management
- Low stock alerts

#### Orders Management
- Comprehensive order tracking
- Order status updates (Pending, Processing, In Transit, Delivered, Cancelled)
- Payment status monitoring
- Detailed order information
- Customer order history

### Analytics
- **Visitor Analytics**: Track website visitors and page views
- **Conversion Metrics**: Monitor conversion rates and revenue
- **Traffic Sources**: Analyze traffic from different sources
- **Top Pages**: Identify best-performing pages
- **Performance Metrics**: Session duration and bounce rate tracking

### Settings
- **Profile Management**: Update personal information
- **Security Settings**: Change password and enable 2FA
- **Notification Preferences**: Customize notification settings
- **Appearance**: Toggle between light/dark themes
- **Preferences**: Language, timezone, and date format settings

## 🛠️ Technology Stack

- **React 18.2**: Modern React with hooks
- **React Router 6**: Client-side routing
- **Vite**: Fast build tool and dev server
- **Recharts**: Beautiful and responsive charts
- **Lucide React**: Modern icon library
- **CSS3**: Custom styling with CSS variables

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. **Clone or navigate to the project directory**
```bash
cd dashboard(P2)
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:3000`

## 🔐 Demo Credentials

Use these credentials to test the application:

- **Email**: admin@company.com
- **Password**: any password (demo mode)

## 📂 Project Structure

```
dashboard(P2)/
├── public/
├── src/
│   ├── layouts/
│   │   ├── DashboardLayout.jsx    # Main dashboard layout
│   │   └── DashboardLayout.css
│   ├── pages/
│   │   ├── Login.jsx              # Login page
│   │   ├── Register.jsx           # Registration page
│   │   ├── Dashboard.jsx          # Main dashboard
│   │   ├── Users.jsx              # User management
│   │   ├── Products.jsx           # Product management
│   │   ├── Orders.jsx             # Order management
│   │   ├── Analytics.jsx          # Analytics page
│   │   ├── Settings.jsx           # Settings page
│   │   ├── Auth.css               # Authentication styles
│   │   ├── Dashboard.css          # Dashboard styles
│   │   ├── Management.css         # Management pages styles
│   │   ├── Analytics.css          # Analytics styles
│   │   └── Settings.css           # Settings styles
│   ├── App.jsx                    # Main app component
│   ├── App.css
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Features Breakdown

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interface
- Collapsible sidebar on mobile

### User Experience
- Smooth animations and transitions
- Loading states
- Form validation
- Error handling
- Toast notifications
- Modal dialogs

### Data Visualization
- Multiple chart types
- Interactive tooltips
- Real-time data updates
- Color-coded metrics
- Trend indicators

### Performance
- Fast load times with Vite
- Optimized bundle size
- Lazy loading
- Efficient rendering

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎯 Future Enhancements

- [ ] Dark mode implementation
- [ ] Real API integration
- [ ] Advanced filtering and sorting
- [ ] Export to PDF/Excel
- [ ] Real-time notifications
- [ ] Multi-language support
- [ ] Advanced analytics with custom date ranges
- [ ] Email integration
- [ ] File upload functionality
- [ ] Activity logs
- [ ] Role-based access control (RBAC)
- [ ] Two-factor authentication

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is a professional dashboard template. Feel free to customize it according to your business needs.

## 📄 License

This project is open source and available for educational and commercial use.

## 👨‍💻 Developer

Built with ❤️ using modern web technologies.

## 📞 Support

For issues or questions, please check the documentation or create an issue.

---

**Note**: This is a frontend-only application. For production use, you'll need to integrate it with a backend API for real data management and authentication.
