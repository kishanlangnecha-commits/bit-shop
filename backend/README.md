# BitNet Shop Backend API

A robust Node.js/Express.js backend API for the BitNet Shop e-commerce platform, built with MongoDB and Mongoose.

## 🚀 Features

- **RESTful API** for product management
- **MongoDB** with Mongoose ODM
- **Data validation** with express-validator
- **CORS** enabled for frontend integration
- **Rate limiting** for security
- **Comprehensive error handling**
- **Database seeding** with sample data
- **Environment configuration**
- **Pagination and filtering**
- **Text search** functionality

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16 or higher)
- **Internet connection** (for MongoDB Atlas cloud database)
- **npm** package manager

## 🛠️ Installation

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the backend root directory:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database Configuration (MongoDB Atlas)
   MONGODB_URI=mongodb+srv://kishan:kishan9914@cluster0.u48ukcv.mongodb.net/bitnet-shop?retryWrites=true&w=majority&appName=Cluster0

   # JWT Configuration (for future authentication)
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=30d

   # CORS Configuration
   FRONTEND_URL=http://localhost:5173
   ```

4. **MongoDB Atlas Setup:**
   The project uses MongoDB Atlas (cloud database) - no local setup required!

5. **Seed the database:**
   ```bash
   npm run seed
   ```

6. **Start the server:**
   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Products

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/products` | Get all products with filtering & pagination | Public |
| GET | `/api/products/featured` | Get featured products | Public |
| GET | `/api/products/categories` | Get all categories | Public |
| GET | `/api/products/:id` | Get single product by ID | Public |
| POST | `/api/products` | Create new product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |

### Health Check

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/health` | Server health check | Public |

## 🔍 Query Parameters

### Get Products (`/api/products`)

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `category` - Filter by category
- `featured` - Filter featured products (true/false)
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `search` - Text search in name and description
- `sortBy` - Sort field (default: createdAt)
- `sortOrder` - Sort direction (asc/desc, default: desc)

### Example Requests

```bash
# Get all products
GET /api/products

# Get featured products
GET /api/products/featured

# Get products with pagination
GET /api/products?page=2&limit=5

# Filter by category
GET /api/products?category=Microcontrollers

# Search products
GET /api/products?search=Arduino

# Filter by price range
GET /api/products?minPrice=10&maxPrice=50

# Combined filters
GET /api/products?category=Components&featured=true&sortBy=price&sortOrder=asc
```

## 📊 Response Format

All API responses follow this format:

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalProducts": 50,
    "hasNext": true,
    "hasPrev": false
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [...] // Validation errors if applicable
}
```

## 📄 Product Schema

```javascript
{
  "_id": "ObjectId",
  "name": "String (required, max 200 chars)",
  "category": "String (required, enum: ['Microcontrollers', 'Single Board Computers', 'Components', 'Tools'])",
  "price": "Number (required, min 0)",
  "image": "String (required)",
  "description": "String (required, max 1000 chars)",
  "stock": "Number (required, min 0, default 0)",
  "rating": "Number (required, min 0, max 5, default 0)",
  "featured": "Boolean (default false)",
  "createdAt": "Date",
  "updatedAt": "Date",
  "inStock": "Boolean (virtual field)"
}
```

## 🗂️ Project Structure

```
backend/
├── config/
│   ├── database.js          # MongoDB connection
│   └── environment.js       # Environment configuration
├── models/
│   └── Product.js          # Product Mongoose schema
├── routes/
│   └── products.js         # Product API routes
├── scripts/
│   └── seedProducts.js     # Database seeding script
├── package.json            # Dependencies and scripts
├── index.js               # Main server file
└── README.md              # This file
```

## 🔒 Security Features

- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Prevent abuse
- **Input Validation** - Data sanitization
- **Error Handling** - Secure error responses

## 🧪 Testing the API

You can test the API using tools like:

- **Postman**
- **Thunder Client** (VS Code extension)
- **curl** commands
- **Browser** (for GET requests)

Example curl request:
```bash
curl -X GET "http://localhost:5000/api/products?featured=true"
```

## 🚀 Deployment

1. **Set production environment variables**
2. **Use a production MongoDB instance**
3. **Configure proper CORS origins**
4. **Set secure JWT secrets**
5. **Enable HTTPS**
6. **Configure reverse proxy** (nginx/Apache)

## 🤝 Frontend Integration

The backend is designed to work with the React frontend. Make sure to:

1. **Update frontend API calls** to use backend endpoints
2. **Handle pagination** in frontend components
3. **Implement search and filtering** UI
4. **Add error handling** for API responses

## 📝 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample products

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Atlas Connection Failed**
   - Check your internet connection
   - Verify MONGODB_URI in .env file is correct
   - Ensure your IP address is whitelisted in MongoDB Atlas Network Access
   - Verify database user permissions in MongoDB Atlas

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill process using the port

3. **CORS Errors**
   - Add frontend URL to CORS origins
   - Check frontend API base URL

4. **Validation Errors**
   - Check request body format
   - Ensure required fields are provided

## 📞 Support

For issues and questions:

1. Check the console logs for error details
2. Verify all environment variables are set
3. Ensure MongoDB is properly configured
4. Check API endpoint URLs and request formats

---

**Built with ❤️ for BitNet Shop e-commerce platform** 