# Rathna Fence Management System

A comprehensive, production-ready full-stack web application for managing fence projects, customer enquiries, quotations, site inspections, inventory, and AI-powered fence recommendations.

## 🚀 Features

### Authentication & Security
- JWT-based authentication
- Role-based access control (Admin/Customer)
- Password reset and recovery
- Secure token management

### Customer Portal
- Create and manage enquiries
- Upload property/site images
- Get AI-powered fence recommendations
- View project status and progress
- Download quotations and invoices
- Schedule and view site inspections
- Request cost estimates

### Admin Dashboard
- **Customer Management**: View, search, and edit customer information
- **Enquiry Management**: Approve/reject enquiries with notes
- **Project Management**: Full project lifecycle tracking
- **Quotation System**: Create, send, and track quotations
- **Site Inspections**: Schedule inspections, upload photos, record measurements
- **Inventory Management**: Track fence materials with low-stock alerts
- **Invoice Management**: Generate and track invoices
- **Analytics Dashboard**: Revenue, growth, and performance metrics

### Advanced Features
- **AI Fence Recommendation Engine**: Analyzes images and suggests fence types
- **Smart Cost Estimator**: Calculate project costs based on parameters
- **Project Timeline**: Visual progress tracking through project stages
- **Gallery Management**: Showcase completed projects
- **Notifications**: In-app and email notifications
- **Google Maps Integration**: Location mapping for projects
- **Multi-file Upload**: Images, documents with validation

## 📋 Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** for data persistence
- **JWT** for authentication
- **Multer** for file uploads
- **Nodemailer** for email notifications
- **Socket.io** (optional) for real-time updates

### Frontend
- **React 18** with React Router
- **Tailwind CSS** for styling
- **Zustand** for state management
- **Axios** for API communication
- **Recharts** for data visualization
- **Framer Motion** for animations

## 🎨 Design
- **Professional Industrial Design Theme**
- **Dark Green (#145333)** - Primary
- **Steel Gray (#464e54)** - Secondary
- **White** - Background
- **Dark Mode Support**
- **Fully Responsive** and Mobile-friendly

## 📁 Project Structure

```
Rathna Fence/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── models/         # Mongoose schemas
│   │   ├── controllers/    # Business logic
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth, error handling
│   │   ├── utils/          # Helpers and utilities
│   │   └── server.js       # Express app entry
│   ├── uploads/            # User uploaded files
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/               # React application
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand stores
│   │   ├── utils/         # API client, helpers
│   │   ├── styles/        # CSS/Tailwind
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── README.md
│
├── docker-compose.yml      # Docker orchestration
├── .env.example           # Environment template
├── README.md              # This file
└── DEPLOYMENT.md          # Deployment guide
```

## 🚀 Getting Started

### Prerequisites
- Node.js v14+
- MongoDB v4.4+
- npm or yarn

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd "Rathna Fence"
```

#### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

Backend runs on `http://localhost:5000`

#### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`

## 📝 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Main Endpoints

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password
- `GET /auth/me` - Get current user

#### Enquiries
- `POST /enquiries` - Create enquiry
- `GET /enquiries/my-enquiries` - Get customer enquiries
- `GET /enquiries` - Get all enquiries (Admin)
- `PATCH /enquiries/:id/approve` - Approve enquiry (Admin)
- `PATCH /enquiries/:id/reject` - Reject enquiry (Admin)

#### Projects
- `POST /projects` - Create project
- `GET /projects/my-projects` - Get customer projects
- `GET /projects/:id` - Get project details
- `PATCH /projects/:id/status` - Update status (Admin)
- `PATCH /projects/:id/progress` - Update progress (Admin)

#### Quotations
- `POST /quotations` - Create quotation (Admin)
- `GET /quotations/:id` - Get quotation
- `POST /quotations/:id/send` - Send quotation (Admin)
- `PATCH /quotations/:id/approve` - Approve quotation
- `PATCH /quotations/:id/reject` - Reject quotation

#### Inventory
- `POST /inventory` - Add item (Admin)
- `GET /inventory` - Get inventory items
- `PATCH /inventory/:id/stock` - Update stock (Admin)
- `GET /inventory/low-stock` - Get low stock alerts (Admin)
- `GET /inventory/stats` - Get inventory statistics (Admin)

#### Analytics
- `GET /analytics/dashboard` - Dashboard stats (Admin)
- `GET /analytics/analytics` - Detailed analytics (Admin)
- `GET /analytics/inventory` - Inventory analytics (Admin)

## 🔐 Security Features

- JWT token authentication with expiration
- Role-based access control (RBAC)
- Password hashing with bcryptjs
- CORS protection
- Helmet.js for security headers
- Input validation with express-validator
- Rate limiting
- Secure file upload handling

## 📧 Email Configuration

Configure SMTP settings in `.env`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
EMAIL_FROM=noreply@rathnafence.com
```

## 🗄️ Database Models

- **Users**: Customer and admin accounts
- **Enquiries**: Customer enquiries with images
- **Projects**: Project lifecycle tracking
- **Quotations**: Project quotations with cost breakdown
- **SiteInspections**: Inspection details and photos
- **Inventory**: Stock management
- **Invoices**: Payment tracking
- **Gallery**: Project showcase photos
- **Notifications**: User notifications

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interfaces
- Optimized performance

## 🚢 Deployment

### Docker Deployment
```bash
docker-compose up
```

### Heroku Deployment
```bash
git push heroku main
```

### Traditional Server
See [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📊 Database Schema

MongoDB Collections:

### Users
```javascript
{
  firstName, lastName, email, phone, password (hashed),
  role (customer/admin), address, profileImage,
  isActive, isEmailVerified, lastLogin, createdAt
}
```

### Projects
```javascript
{
  projectId, customerId, projectName, fenceType,
  location, projectDetails, status, timeline,
  quotation, siteInspection, projectPhotos,
  progress (0-100), createdAt, updatedAt
}
```

### Quotations
```javascript
{
  quotationId, projectId, customerId, lineItems,
  costBreakdown, status, validTill, pdfUrl,
  approvedDate, rejectedDate, createdAt
}
```

## 🔄 Project Workflow

1. **Enquiry Submitted** → Customer creates enquiry with images
2. **Site Inspection Scheduled** → Admin schedules inspection
3. **Inspection Completed** → Inspector uploads photos and notes
4. **Quotation Generated** → Admin creates and sends quotation
5. **Customer Approval** → Customer reviews and approves
6. **Installation In Progress** → Project execution begins
7. **Installation Completed** → Project photos uploaded to gallery
8. **Project Closed** → Project marked as complete

## 🤖 AI Features

### Fence Recommendation
- Image analysis
- Property type detection
- Security requirement assessment
- Material suggestions
- Durability estimates

### Cost Estimator
- Perimeter-based calculation
- Material cost computation
- Labour cost estimation
- Transportation calculation
- Tax inclusion

## 📞 Contact & Support

- Email: support@rathnafence.com
- Phone: [Your Phone Number]
- WhatsApp: [Your WhatsApp Number]

## 📄 License

MIT License - Feel free to use this project for commercial purposes.

## 👥 Contributors

- Rathna Fence Team

## 🎯 Future Enhancements

- [ ] Payment gateway integration
- [ ] SMS notifications
- [ ] Advanced analytics and reporting
- [ ] Customer feedback and ratings
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] 3D fence visualization
- [ ] Augmented Reality preview
- [ ] Blockchain for contract verification
- [ ] Advanced AI image recognition

---

**Last Updated**: June 2024  
**Version**: 1.0.0  
**Status**: Production Ready
