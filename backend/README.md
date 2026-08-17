# Rathna Fence Management System - Backend

Production-ready Node.js/Express backend API for the Smart Fence Management System.

## Features

- **Authentication**: JWT-based user authentication with role-based access control
- **Customer Management**: Complete customer lifecycle management
- **Enquiry Management**: Track and manage customer enquiries
- **Project Management**: Full project tracking with timeline
- **Quotation System**: Generate, send, and manage quotations
- **Site Inspection**: Schedule and manage site inspections
- **Inventory Management**: Track fence materials and components
- **Invoice Management**: Generate and track invoices
- **Analytics**: Comprehensive dashboards and analytics
- **Gallery Management**: Showcase project photos
- **Email Notifications**: Automated email communications
- **File Upload**: Support for image and document uploads

## Prerequisites

- Node.js v14+
- MongoDB v4.4+
- npm or yarn

## Installation

```bash
cd backend
npm install
```

## Environment Setup

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```
MONGODB_URI=mongodb://localhost:27017/rathna-fence
JWT_SECRET=your_secret_key
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_USER=your_email@gmail.com
```

## Running the Application

### Development Mode

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### Production Mode

```bash
npm start
```

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register
```
POST /auth/register
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "securePassword"
}
```

#### Login
```
POST /auth/login
{
  "email": "john@example.com",
  "password": "securePassword"
}
```

#### Get Current User
```
GET /auth/me
Authorization: Bearer {token}
```

### Project Endpoints

#### Create Project
```
POST /projects
Authorization: Bearer {token}
{
  "projectName": "Boundary Fence",
  "fenceType": "boundary",
  "location": { ... },
  "projectDetails": { ... }
}
```

#### Get My Projects
```
GET /projects/my-projects
Authorization: Bearer {token}
```

#### Get All Projects (Admin)
```
GET /projects
Authorization: Bearer {token}
```

### Enquiry Endpoints

#### Create Enquiry
```
POST /enquiries
Authorization: Bearer {token}
{
  "propertyType": "residential",
  "landSize": { "value": 5000, "unit": "sqft" },
  "securityRequirement": "medium",
  "budget": { "min": 50000, "max": 100000 }
}
```

#### Get My Enquiries
```
GET /enquiries/my-enquiries
Authorization: Bearer {token}
```

### Quotation Endpoints

#### Create Quotation (Admin)
```
POST /quotations
Authorization: Bearer {token}
{
  "projectId": "...",
  "lineItems": [...],
  "costBreakdown": {...}
}
```

#### Send Quotation (Admin)
```
POST /quotations/{id}/send
Authorization: Bearer {token}
```

#### Approve Quotation
```
PATCH /quotations/{id}/approve
Authorization: Bearer {token}
```

### Inventory Endpoints

#### Add Inventory Item (Admin)
```
POST /inventory
Authorization: Bearer {token}
{
  "itemName": "Chain Link Roll",
  "category": "chain-link-rolls",
  "quantity": 50,
  "minStockLevel": 10
}
```

#### Get Inventory
```
GET /inventory
Authorization: Bearer {token}
```

#### Update Stock (Admin)
```
PATCH /inventory/{id}/stock
Authorization: Bearer {token}
{
  "quantity": 10,
  "action": "add"
}
```

### Analytics Endpoints

#### Dashboard Stats (Admin)
```
GET /analytics/dashboard
Authorization: Bearer {token}
```

#### Analytics (Admin)
```
GET /analytics/analytics
Authorization: Bearer {token}
```

## Database Schema

### Users Collection
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  phone: String (unique),
  password: String (hashed),
  role: String (customer/admin),
  isActive: Boolean,
  createdAt: Date
}
```

### Projects Collection
```javascript
{
  projectId: String (unique),
  customerId: ObjectId,
  projectName: String,
  status: String,
  fenceType: String,
  location: Object,
  timeline: Array,
  progress: Number,
  createdAt: Date
}
```

### Enquiries Collection
```javascript
{
  enquiryId: String (unique),
  customerId: ObjectId,
  propertyType: String,
  status: String (pending/approved/rejected/converted),
  propertyImages: Array,
  createdAt: Date
}
```

### Quotations Collection
```javascript
{
  quotationId: String (unique),
  projectId: ObjectId,
  customerId: ObjectId,
  lineItems: Array,
  costBreakdown: Object,
  status: String (draft/sent/approved/rejected),
  createdAt: Date
}
```

### Inventory Collection
```javascript
{
  itemId: String (unique),
  itemName: String,
  category: String,
  quantity: Number,
  minStockLevel: Number,
  unitCost: Number,
  sellingPrice: Number,
  createdAt: Date
}
```

## File Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── models/                  # Mongoose schemas
│   │   ├── User.js
│   │   ├── Project.js
│   │   ├── Enquiry.js
│   │   ├── Quotation.js
│   │   └── ... (other models)
│   ├── controllers/             # Business logic
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   └── ... (other controllers)
│   ├── routes/                  # API routes
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   └── ... (other routes)
│   ├── middleware/              # Custom middleware
│   │   ├── auth.js              # JWT authentication
│   │   ├── errorHandler.js      # Error handling
│   │   └── upload.js            # File upload config
│   ├── utils/                   # Utility functions
│   │   ├── tokenService.js      # Token generation
│   │   ├── emailService.js      # Email sending
│   │   ├── costCalculator.js    # Cost calculation
│   │   └── notificationService.js
│   └── server.js                # Entry point
├── uploads/                     # Uploaded files
├── package.json
├── .env.example
└── README.md
```

## Error Handling

The API uses standard HTTP status codes and returns error responses in this format:

```json
{
  "success": false,
  "error": {
    "status": 400,
    "message": "Error description"
  }
}
```

## Security Features

- JWT-based authentication with expiration
- Role-based access control (RBAC)
- Password hashing with bcryptjs
- CORS protection
- Helmet for HTTP headers security
- Input validation with express-validator
- File upload size limits
- Environment-based configuration

## Deployment

### Heroku
```bash
git push heroku main
```

### Docker
```bash
docker build -t rathna-fence-backend .
docker run -p 5000:5000 rathna-fence-backend
```

### Traditional Server
1. Install Node.js and MongoDB
2. Clone repository
3. Run `npm install`
4. Configure `.env`
5. Run `npm start`
6. Use PM2 for process management: `pm2 start src/server.js`

## Testing

```bash
npm run test
npm run test:watch
```

## Support

For issues or questions, contact: support@rathnafence.com

## License

MIT
