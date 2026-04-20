# Micro Frontend Demo

A production-ready micro-frontend architecture using Vite, React, and Module Federation. This project demonstrates scalable micro-frontend patterns with shared components, lazy loading, and independent deployments.

## 🏗️ Architecture

```
micro-frontend-demo/
├── host-app/          # Main container application (Port 5000)
├── web-app/           # User-facing remote app (Port 5001)
├── admin-app/         # Admin remote app (Port 5002)
├── shared/            # Shared UI components and utilities (Port 5003)
└── README.md
```

### Applications

- **Host App**: Container application that manages routing and dynamically loads remote apps
- **Web App**: User-facing dashboard with data visualization and mock data
- **Admin App**: Administrative dashboard with forms and authentication
- **Shared UI**: Common components and auth context shared across all apps

## 🚀 Features

### Host App
- ✅ Dynamic routing between micro frontends
- ✅ Lazy loading of remote applications
- ✅ Shared dependency management (React, React DOM)
- ✅ Responsive navigation with active states
- ✅ Error boundaries and loading states

### Web App
- ✅ Interactive dashboard with statistics
- ✅ User and product data tables
- ✅ Chart visualization
- ✅ Tab-based navigation
- ✅ Mock data with realistic structure

### Admin App
- ✅ Authentication system with login/logout
- ✅ User management forms
- ✅ Product management forms
- ✅ Admin dashboard with statistics
- ✅ Role-based access control simulation

### Shared Components
- ✅ Reusable Button component (multiple variants)
- ✅ Card component with hover effects
- ✅ Modal component for dialogs
- ✅ LoadingSpinner component
- ✅ Shared AuthContext for authentication
- ✅ TypeScript-ready exports

## 🛠️ Technology Stack

- **Build Tool**: Vite 5.2.0
- **Framework**: React 18.2.0
- **Module Federation**: @originjs/vite-plugin-federation
- **Routing**: React Router DOM 6.8.1
- **State Management**: Zustand (Admin App)
- **Styling**: CSS Modules with component-scoped styles

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd micro-frontend-demo
   ```

2. **Install dependencies for all applications**
   ```bash
   # Host App
   cd host-app
   npm install
   
   # Web App
   cd ../web-app
   npm install
   
   # Admin App
   cd ../admin-app
   npm install
   
   # Shared UI
   cd ../shared
   npm install
   ```

## 🏃‍♂️ Running the Applications

### Development Mode

Start all applications in separate terminals in this specific order:

1. **Start Shared UI** (Port 5003)
   ```bash
   cd shared
   npm run dev
   ```

2. **Start Admin App** (Port 5002)
   ```bash
   cd admin-app
   npm run dev
   ```

3. **Start Web App** (Port 5001)
   ```bash
   cd web-app
   npm run dev
   ```

4. **Start Host App** (Port 5000)
   ```bash
   cd host-app
   npm run dev
   ```

### Access the Applications

- **Host App**: http://localhost:5000
- **Web App**: http://localhost:5001 (standalone)
- **Admin App**: http://localhost:5002 (standalone)
- **Shared UI**: http://localhost:5003 (component library)

## 🔐 Authentication

### Demo Credentials

**Admin App Login:**
- Username: `admin`
- Password: `admin123`

**Shared Auth Context:**
- User Login: `user@example.com` / `password`
- Admin Login: `admin@example.com` / `admin123`

## 📱 Usage Guide

### Navigation
1. Open the Host App at http://localhost:5000
2. Navigate between Web App and Admin App using the navigation buttons
3. Each remote app loads dynamically with lazy loading

### Web App Features
- **Dashboard**: View statistics and activity charts
- **Users Tab**: Browse user data with status indicators
- **Products Tab**: View product inventory with stock levels

### Admin App Features
- **Authentication**: Login with admin credentials
- **Dashboard**: Admin statistics and quick actions
- **Add User**: Create new user accounts with roles
- **Add Product**: Add products to inventory

## 🏗️ Module Federation Configuration

### Host App (Consumer)
```javascript
// vite.config.js
federation({
  name: 'host-app',
  remotes: {
    webApp: 'http://localhost:5001/assets/remoteEntry.js',
    adminApp: 'http://localhost:5002/assets/remoteEntry.js',
    sharedUI: 'http://localhost:5003/assets/remoteEntry.js',
  },
  shared: ['react', 'react-dom'],
})
```

### Remote Apps (Providers)
```javascript
// vite.config.js
federation({
  name: 'webApp',
  filename: 'remoteEntry.js',
  exposes: {
    './WebApp': './src/WebApp.jsx',
    './Dashboard': './src/components/Dashboard.jsx',
  },
  shared: ['react', 'react-dom'],
})
```

## 🚀 Production Build

### Build All Applications
```bash
# Build in dependency order
cd shared && npm run build
cd ../admin-app && npm run build
cd ../web-app && npm run build
cd ../host-app && npm run build
```

### Deployment Considerations
1. Deploy all applications to the same domain for optimal performance
2. Configure CORS headers for cross-origin requests
3. Use CDN for static assets
4. Implement proper error monitoring
5. Set up health checks for each micro frontend

## 🔧 Development Tips

### Hot Module Replacement
- All apps support HMR during development
- Changes to shared components reflect across all consuming apps

### Debugging
- Use browser dev tools to inspect network requests for remoteEntry.js files
- Check console for module federation loading errors
- Verify all apps are running before accessing the host app

### Common Issues
1. **"Remote container not loaded"**: Ensure all remote apps are running
2. **CORS errors**: Check that all apps are serving from localhost during development
3. **Port conflicts**: Modify port numbers in vite.config.js if needed

## 📊 Performance Optimizations

- ✅ Code splitting with lazy loading
- ✅ Shared dependencies to reduce bundle size
- ✅ Dynamic imports for remote components
- ✅ Optimized build configuration
- ✅ Component-level lazy loading

## 🧪 Testing

### Manual Testing Checklist
- [ ] Host app loads and navigation works
- [ ] Web app loads dynamically and displays data
- [ ] Admin app authentication works correctly
- [ ] Shared components render properly
- [ ] Lazy loading states display correctly
- [ ] Error handling for failed remote loads

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test all applications work together
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Module Federation for enabling micro-frontend architecture
- Vite for fast development experience
- React for component-based UI development
