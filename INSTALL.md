# Installation Instructions

## Prerequisites

Before you begin, make sure you have the following installed:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

## Step-by-Step Installation

### 1. Navigate to Project Directory

```bash
cd "C:\Users\kipujar\OneDrive - Cisco\Desktop\dashboard(P2)"
```

Or if you're already in the directory, just proceed to the next step.

### 2. Install Dependencies

Run the following command to install all required packages:

```bash
npm install
```

This will install:
- React 18.2
- React Router DOM 6.20
- Recharts 2.10
- Lucide React 0.294
- Vite 5.0
- And other necessary dependencies

**Wait for installation to complete** (may take 2-3 minutes)

### 3. Start the Development Server

Once installation is complete, start the server:

```bash
npm run dev
```

You should see output like:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 4. Open in Browser

The application will automatically open in your default browser, or manually navigate to:

```
http://localhost:3000
```

### 5. Login

Use these demo credentials:
- **Email**: `admin@company.com`
- **Password**: any password (just type something)

## What You'll See

After logging in, you'll have access to:

1. **Dashboard** - Main overview with statistics and charts
2. **Users** - User management interface
3. **Products** - Product inventory management
4. **Orders** - Order tracking and management
5. **Analytics** - Detailed analytics and reports
6. **Settings** - Profile and preferences

## Troubleshooting

### If `npm install` fails:

```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install
```

### If port 3000 is already in use:

Edit `vite.config.js` and change the port:
```javascript
server: {
  port: 3001, // or any other available port
}
```

### If you see "Module not found" errors:

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### On Windows PowerShell:

```powershell
# If you can't delete node_modules
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

## Building for Production

When ready to deploy:

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

The production files will be in the `dist/` folder.

## Next Steps

1. Explore all the pages and features
2. Check `README.md` for detailed feature documentation
3. Read `SETUP_GUIDE.md` for customization instructions
4. Review `FEATURES.md` for complete feature list

## Need Help?

- Check browser console (F12) for errors
- Ensure Node.js version is 14 or higher: `node --version`
- Ensure npm is installed: `npm --version`
- Make sure you're in the correct directory

## Success Checklist

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install` completed)
- [ ] Development server running (`npm run dev`)
- [ ] Browser opens to http://localhost:3000
- [ ] Login page displays correctly
- [ ] Can login with demo credentials
- [ ] Dashboard displays with charts and data

---

**Congratulations!** 🎉 Your Company Admin Dashboard is now running!
