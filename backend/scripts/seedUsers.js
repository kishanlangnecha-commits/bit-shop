const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');
const connectDB = require('../config/database');

// Sample user data
const users = [
  {
    name: 'John Doe',
    email: 'user@example.com',
    phone: '9876543210',
    password: 'password123',
    address: '',
    role: 'user'
  },
  {
    name: 'Admin User',
    email: 'admin@example.com',
    phone: '8765432109',
    password: 'admin123',
    address: '',
    role: 'admin'
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '7654321098',
    password: 'jane123',
    address: '',
    role: 'user'
  },
  {
    name: 'Bob Wilson',
    email: 'bob@example.com',
    phone: '6543210987',
    password: 'bob123',
    address: '',
    role: 'user'
  },
  {
    name: 'Alice Johnson',
    email: 'alice@example.com',
    phone: '5432109876',
    password: 'alice123',
    address: '',
    role: 'user'
  }
];

const seedUsers = async () => {
  try {
    // Connect to database
    await connectDB();
    console.log('Connected to MongoDB...');

    // Clear existing users (optional - remove this if you want to keep existing users)
    console.log('Clearing existing users...');
    await User.deleteMany({});

    // Insert seed users
    console.log('Inserting seed users...');
    const createdUsers = await User.create(users);

    console.log(`✅ Successfully seeded ${createdUsers.length} users:`);
    createdUsers.forEach(user => {
      console.log(`  - ${user.name} (${user.email}) - Role: ${user.role}`);
    });

    console.log('\n🔐 Test Login Credentials:');
    console.log('User: user@example.com / password123');
    console.log('Admin: admin@example.com / admin123');
    console.log('Jane: jane@example.com / jane123');
    console.log('Bob: bob@example.com / bob123');
    console.log('Alice: alice@example.com / alice123');

    console.log('\n📱 Phone Login (alternative):');
    console.log('User: 9876543210 / password123');
    console.log('Admin: 8765432109 / admin123');
    console.log('Jane: 7654321098 / jane123');
    console.log('Bob: 6543210987 / bob123');
    console.log('Alice: 5432109876 / alice123');

  } catch (error) {
    console.error('❌ Error seeding users:', error);
    process.exit(1);
  } finally {
    // Close connection
    mongoose.connection.close();
    console.log('\n🔌 Database connection closed.');
    process.exit(0);
  }
};

// Run the seed function
console.log('🌱 Starting user seeding process...');
seedUsers(); 