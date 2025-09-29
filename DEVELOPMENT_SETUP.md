# BitNet Shop - Development Setup Guide

This guide will help you set up and run both the frontend (React + Vite) and backend (Node.js + Express) in development mode.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Internet connection (for MongoDB Atlas cloud database)

### 1. Clone and Setup

```bash
# If you haven't already, navigate to your project directory
cd bitnet-shop
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
# Create a .env file with the following content:
```

Create `backend/.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://kishan:kishan9914@cluster0.u48ukcv.mongodb.net/bitnet-shop?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=30d
FRONTEND_URL=http://localhost:5173
```

```bash
# Note: MongoDB Atlas is pre-configured, no local MongoDB setup required!

# Seed the database with sample products
npm run seed

# Start the backend server
npm run dev
```

The backend API will be running on `http://localhost:5000`

### 🔐 **MongoDB Atlas Configuration**

The project is configured to use MongoDB Atlas (cloud database). The connection is already set up, but for security in production:

1. **For Development:** The current connection string works out of the box
2. **For Production:** Create your own MongoDB Atlas cluster and update the connection string
3. **Security Note:** The current credentials are for development only

**To set up your own MongoDB Atlas:**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create database user with read/write permissions
4. Whitelist your IP address in Network Access
5. Get your connection string and update `MONGODB_URI` in `.env`

### 3. Frontend Setup

Open a new terminal window/tab:

```bash
# Navigate to frontend directory (from project root)
cd bitnet-shop

# Install dependencies (if not already done)
npm install

# Start the frontend development server
npm run dev
```

The frontend will be running on `http://localhost:5173`

## 🔧 Development Workflow

### Running Both Servers

You need to run both servers simultaneously:

1. **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Terminal 2 - Frontend:**
   ```bash
   cd bitnet-shop  # (the main frontend directory)
   npm run dev
   ```

### API Integration

The frontend is configured to proxy API calls to the backend:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- API calls from frontend automatically proxy to backend via Vite configuration

### Testing the Setup

1. **Check Backend Health:**
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **Check API Endpoints:**
   ```bash
   # Get all products
   curl http://localhost:5000/api/products
   
   # Get featured products
   curl http://localhost:5000/api/products/featured
   ```

3. **Check Frontend:**
   Open `http://localhost:5173` in your browser

## 📁 Project Structure

```
bitnet-shop/
├── backend/                 # Node.js/Express API
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── index.js            # Main server file
│   ├── package.json
│   └── .env                # Environment variables
├── src/                    # React frontend source
├── public/                 # Static assets
├── index.html             # Frontend entry point
├── vite.config.js         # Vite configuration with API proxy
└── package.json           # Frontend dependencies
```

## 🐛 Troubleshooting

### Common Issues:

1. **MIME Type Error (main.jsx):**
   - Make sure backend is running on port 5000
   - Make sure frontend is running on port 5173
   - Restart both servers if needed

2. **MongoDB Atlas Connection Failed:**
   ```bash
   # Check your internet connection
   # Verify the MONGODB_URI in backend/.env is correct
   # Ensure your IP address is whitelisted in MongoDB Atlas
   ```

3. **Port Already in Use:**
   ```bash
   # Kill processes on specific ports
   npx kill-port 5000  # Backend
   npx kill-port 5173  # Frontend
   ```

4. **API Calls Failing:**
   - Verify backend is running and healthy: `curl http://localhost:5000/api/health`
   - Check browser network tab for errors
   - Ensure Vite proxy is working correctly

5. **Products Not Loading:**
   - Run the seed script: `cd backend && npm run seed`
   - Check MongoDB Atlas connection
   - Verify API endpoints are responding
   - Check if your IP is whitelisted in MongoDB Atlas Network Access

### Development Scripts

**Backend (`cd backend`):**
- `npm run dev` - Start with nodemon (auto-restart)
- `npm start` - Start in production mode
- `npm run seed` - Seed database with sample data

**Frontend (`cd bitnet-shop`):**
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🚀 Production Build

To build for production:

1. **Build Frontend:**
   ```bash
   cd bitnet-shop
   npm run build
   ```

2. **Set Production Environment:**
   ```bash
   cd backend
   # Update .env file
   NODE_ENV=production
   ```

3. **Start Production Server:**
   ```bash
   npm start
   ```

The backend will serve both API and frontend files in production mode.

## 📝 Next Steps

Once both servers are running:

1. **Update Product Data:** Modify `backend/scripts/seedProducts.js` and re-run `npm run seed`
2. **Add Authentication:** Implement user registration/login API endpoints
3. **Connect Frontend to API:** Replace static data imports with API calls
4. **Add More Features:** Implement cart persistence, user accounts, etc.

## 🆘 Need Help?

- Check the terminal output for detailed error messages
- Verify all environment variables are set correctly
- Ensure all dependencies are installed
- Make sure MongoDB is running and accessible

---

**Happy Coding! 🎉** 