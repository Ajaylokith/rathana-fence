# Rathna Fence Management System - Frontend

Modern React frontend for the Smart Fence Management System with Tailwind CSS.

## Features

- **Authentication**: Complete auth flow with login/register/forgot password
- **Customer Portal**: Create enquiries, view projects, manage quotations
- **Admin Dashboard**: Manage customers, enquiries, projects, and inventory
- **Responsive Design**: Mobile-friendly with Tailwind CSS
- **State Management**: Zustand for global state
- **API Integration**: Axios with interceptors
- **Real-time Notifications**: Toast notifications
- **Dark Mode**: Professional dark theme
- **Charts & Analytics**: Recharts for data visualization

## Prerequisites

- Node.js v14+
- npm or yarn

## Installation

```bash
cd frontend
npm install
```

## Environment Setup

Create a `.env` file:

```bash
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key
```

## Running the Application

### Development Mode

```bash
npm start
```

The app will run on `http://localhost:3000`

### Production Build

```bash
npm run build
```

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── admin/
│   │   │   └── Sidebar.js
│   │   └── customer/
│   │       └── Sidebar.js
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   └── ForgotPasswordPage.js
│   │   ├── admin/
│   │   │   ├── Dashboard.js
│   │   │   └── pages/
│   │   └── customer/
│   │       ├── Dashboard.js
│   │       └── pages/
│   ├── store/
│   │   ├── authStore.js
│   │   └── uiStore.js
│   ├── utils/
│   │   ├── apiClient.js
│   │   └── api.js
│   ├── styles/
│   │   └── index.css
│   ├── App.js
│   └── index.js
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Available Scripts

- `npm start` - Run development server
- `npm run build` - Create production build
- `npm test` - Run tests

## Key Dependencies

- **React Router**: Navigation between pages
- **Axios**: HTTP client for API calls
- **Zustand**: State management
- **Tailwind CSS**: Styling
- **React Icons**: Icon library
- **Recharts**: Data visualization
- **Framer Motion**: Animations
- **React Hot Toast**: Notifications

## API Integration

The frontend communicates with the backend API at `http://localhost:5000/api`.

Example API calls:

```javascript
import { authAPI, projectAPI } from '@/utils/api';

// Login
const response = await authAPI.login(email, password);

// Get projects
const projects = await projectAPI.getMyProjects();

// Create enquiry
const enquiry = await enquiryAPI.createEnquiry(data);
```

## Authentication

Users authenticate via JWT tokens stored in localStorage.

- Admin users access `/admin/*` routes
- Customer users access `/customer/*` routes
- Unauthenticated users are redirected to `/login`

## Styling

Uses Tailwind CSS with custom theme:

- Primary Color: Dark Green (#145333)
- Secondary Color: Steel Gray (#464e54)
- Background: White

## Deployment

### Vercel

```bash
vercel deploy
```

### Netlify

```bash
netlify deploy --prod --dir=build
```

### Traditional Server

```bash
npm run build
# Serve the build/ directory with nginx or apache
```

## Support

For issues or questions, contact: support@rathnafence.com

## License

MIT
