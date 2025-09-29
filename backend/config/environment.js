// Environment configuration
// Create a .env file in the backend root with these variables:

/*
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

# File Upload Configuration (if needed)
MAX_FILE_SIZE=10mb
*/

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI || 'mongodb+srv://kishan:kishan9914@cluster0.u48ukcv.mongodb.net/bitnet-shop?retryWrites=true&w=majority&appName=Cluster0',
  jwtSecret: process.env.JWT_SECRET || 'your_super_secret_jwt_key_here',
  jwtExpire: process.env.JWT_EXPIRE || '30d',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  maxFileSize: process.env.MAX_FILE_SIZE || '10mb'
};

module.exports = config; 