const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('../models/Product');

// Import the products data from frontend
const productsData = [
  {
    name: 'Arduino Lalit phone',
    category: 'Microcontrollers',
    price: 1908,
    image: '/images/arduino-uno.svg',
    description: 'The Arduino Uno R3 is a microcontroller board based on the ATmega328. It has 14 digital input/output pins, 6 analog inputs, a 16 MHz ceramic resonator, a USB connection, a power jack, and a reset button.',
    stock: 50,
    rating: 4.8,
    featured: true
  },
  {
    name: 'Raspberry Pi 4 Model B',
    category: 'Single Board Computers',
    price: 4647,
    image: '/images/Raspberry Pi 4 Model.jpg',
    description: 'The Raspberry Pi 4 Model B is the latest product in the popular Raspberry Pi range of computers, offering ground-breaking increases in processor speed, multimedia performance, memory, and connectivity compared to the prior-generation boards.',
    stock: 25,
    rating: 4.9,
    featured: true
  },
  {
    name: 'SquadPixel Esp-32 Wifi, Bluetooth, Dual Core Chip Development Board (ESP-WROOM-32)',
    category: 'Microcontrollers',
    price: 995,
    image: '/images/SquadPixel Esp-32.jpg',
    description: 'The ESP32 is a powerful, generic Wi-Fi+BT+BLE MCU module that targets a wide variety of applications, from low-power sensor networks to the most demanding tasks, such as voice encoding, music streaming, and MP3 decoding.',
    stock: 40,
    rating: 4.7,
    featured: true
  },
  {
    name: 'Breadboard 830 Points',
    category: 'Components',
    price: 497,
    image: '/images/Breadboard.jpg',
    description: 'This large solderless breadboard features 830 tie points with a standard layout that accepts DIP ICs and other components. The board is mounted on an adhesive metal backing that can be attached to a surface.',
    stock: 100,
    rating: 4.5,
    featured: true
  },
  {
    name: 'Jumper Wire Kit',
    category: 'Components',
    price: 663,
    image: '/images/jumper-wires.svg',
    description: 'A comprehensive kit of 120 multi-colored jumper wires of different lengths for breadboard and prototype work. Includes male-to-male, male-to-female, and female-to-female varieties.',
    stock: 120,
    rating: 4.6,
    featured: false
  },
  {
    name: 'LED Assortment Kit',
    category: 'Components',
    price: 829,
    image: '/images/LED Assortment Kit.jpg',
    description: 'This assortment contains 300 LEDs in various colors (red, green, blue, yellow, white) and sizes. Perfect for indicators, displays, and creative projects.',
    stock: 75,
    rating: 4.4,
    featured: true
  },
  {
    name: 'Soldering Iron Kit',
    category: 'Tools',
    price: 2489,
    image: '/images/Soldering Iron Kit.jpg',
    description: 'Complete soldering kit including a 60W adjustable temperature soldering iron, stand, solder wire, desoldering pump, and various tips and accessories.',
    stock: 30,
    rating: 4.7,
    featured: true
  },
  {
    name: 'Digital Multimeter',
    category: 'Tools',
    price: 2074,
    image: '/images/multimeter.svg',
    description: 'Professional digital multimeter for measuring voltage, current, resistance, continuity, diodes, and more. Features a backlit LCD display and protective rubber holster.',
    stock: 35,
    rating: 4.6,
    featured: true
  },
  {
    name: 'Electronics Kit with Power Supply Module, Jumper Wire, Precision Potentiometer, 830 tie-points Breadboard',
    category: 'Components',
    price: 1078,
    image: '/images/Electronics Kit.jpg',
    description: 'Complete resistor kit with 600 pieces ranging from 0Ω to 10MΩ. Perfect for electronic projects and prototyping. Includes a convenient storage box with labeled compartments.',
    stock: 60,
    rating: 4.7,
    featured: true
  },
  {
    name: 'Arduino UNO R3 SMD Development Board',
    category: 'Components',
    price: 1244,
    image: '/images/Arduino UNO.jpg',
    description: 'Comprehensive capacitor kit containing ceramic, electrolytic, and tantalum capacitors in various values. Includes 300 pieces with clear labeling and a storage case.',
    stock: 45,
    rating: 4.5,
    featured: true
  },
  {
    name: 'Robotbanao Electronic Components Kit',
    category: 'Microcontrollers',
    price: 1244,
    image: '/images/Robotbabao.jpg',
    description: 'The Arduino Nano is a small, complete, and breadboard-friendly board based on the ATmega328. It has similar functionality to the Arduino Uno but in a smaller form factor.',
    stock: 30,
    rating: 4.6,
    featured: true
  },
  {
    name: 'Double Sided PCB Board Prototype Kit',
    category: 'Single Board Computers',
    price: 8299,
    image: '/images/Double Sided.jpg',
    description: 'The NVIDIA Jetson Nano Developer Kit is a small, powerful computer for AI applications, delivering 472 GFLOPS of compute performance with a quad-core ARM CPU and a 128-core NVIDIA GPU.',
    stock: 15,
    rating: 4.8,
    featured: true
  },
  {
    name: 'Charohm Green LED Electronic Components Kit, 100 Pieces, 5mm Diffused, 3.2V (100, Green, 5mm) - 100MHz',
    category: 'Tools',
    price: 29049,
    image: '/images/Charohm Green LED.jpg',
    description: 'Professional digital oscilloscope with 100MHz bandwidth, 2 channels, and a high-resolution color display. Perfect for electronic debugging and signal analysis.',
    stock: 10,
    rating: 4.9,
    featured: false
  },
  {
    name: 'Raspberry Pi Pico',
    category: 'Microcontrollers',
    price: 414,
    image: '/images/raspberry-pi-pico.svg',
    description: 'The Raspberry Pi Pico is a tiny, fast, and versatile microcontroller board built around the RP2040, running at 133MHz with 264KB of RAM and 2MB of flash memory.',
    stock: 85,
    rating: 4.5,
    featured: false
  },
  {
    name: 'Logic Analyzer',
    category: 'Tools',
    price: 4979,
    image: '/images/logic-analyzer.svg',
    description: '8-channel USB logic analyzer for debugging digital circuits. Samples at up to 24MHz with support for most common protocols including I2C, SPI, and UART.',
    stock: 20,
    rating: 4.6,
    featured: false
  },
  {
    name: 'BeagleBone Black',
    category: 'Single Board Computers',
    price: 4976,
    image: '/images/beaglebone-black.svg',
    description: 'The BeagleBone Black is a low-cost, community-supported development platform for ARM Cortex-A8 processor developers and hobbyists.',
    stock: 18,
    rating: 4.5,
    featured: false
  },
  {
    name: 'Transistor Assortment Kit',
    category: 'Components',
    price: 1161,
    image: '/images/transistor-kit.svg',
    description: 'Contains 200 commonly used transistors including NPN, PNP, MOSFET, and more. Ideal for electronic repairs and prototyping projects.',
    stock: 40,
    rating: 4.3,
    featured: false
  },
  {
    name: 'Temperature Sensor Module',
    category: 'Components',
    price: 539,
    image: '/images/temp-sensor.svg',
    description: 'Digital temperature and humidity sensor module compatible with Arduino, Raspberry Pi, and other microcontrollers. High precision and easy to interface.',
    stock: 65,
    rating: 4.4,
    featured: false
  },
  {
    name: 'Precision Screwdriver Set',
    category: 'Tools',
    price: 1659,
    image: '/images/screwdriver-set.svg',
    description: 'Professional 48-piece precision screwdriver set for electronics repair. Includes various bit types such as Phillips, Torx, and Hex in a compact carrying case.',
    stock: 25,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Arduino Mega 2560',
    category: 'Microcontrollers',
    price: 2904,
    image: '/images/arduino-mega.svg',
    description: 'The Arduino Mega 2560 is a microcontroller board based on the ATmega2560. It has 54 digital input/output pins, 16 analog inputs, 4 UARTs, and a larger memory capacity.',
    stock: 22,
    rating: 4.8,
    featured: true
  },
  {
    name: 'Raspberry Pi Zero W',
    category: 'Single Board Computers',
    price: 1327,
    image: '/images/raspberry-pi-zero.svg',
    description: 'The Raspberry Pi Zero W extends the Pi Zero family with added connectivity, featuring integrated WiFi and Bluetooth. Perfect for IoT projects and embedded applications.',
    stock: 28,
    rating: 4.5,
    featured: false
  },
  {
    name: 'DC Motor Assortment',
    category: 'Components',
    price: 1576,
    image: '/images/dc-motors.svg',
    description: 'Kit containing 6 different DC motors of various sizes and voltages. Ideal for robotics projects, automations, and educational purposes.',
    stock: 32,
    rating: 4.2,
    featured: false
  },
  {
    name: 'RFID Reader/Writer Module',
    category: 'Components',
    price: 743,
    image: '/images/rfid-module.svg',
    description: 'MFRC522 RFID reader/writer module with cards and keychain tags. Compatible with Arduino, Raspberry Pi, and other microcontrollers. Perfect for access control systems.',
    stock: 45,
    rating: 4.4,
    featured: false
  },
  {
    name: 'OLED Display - 0.96"',
    category: 'Components',
    price: 580,
    image: '/images/oled-display.svg',
    description: '128x64 pixel I2C OLED display module with high contrast and low power consumption. Perfect for displaying sensor readings in your electronic projects.',
    stock: 50,
    rating: 4.6,
    featured: false
  },
  {
    name: 'Micro:bit V2',
    category: 'Microcontrollers',
    price: 1656,
    image: '/images/microbit.svg',
    description: 'BBC Micro:bit V2 is a pocket-sized computer with built-in motion detection, compass, LED display, and Bluetooth. Great for beginners and educational use.',
    stock: 40,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Heat Shrink Tubing Kit',
    category: 'Tools',
    price: 1078,
    image: '/images/heat-shrink.svg',
    description: 'Comprehensive heat shrink tubing kit with 5 different diameters and 5 colors. Contains 580 pieces in a convenient storage box. Essential for wire insulation and protection.',
    stock: 60,
    rating: 4.5,
    featured: false
  },
  {
    name: 'Servo Motor Kit',
    category: 'Components',
    price: 2074,
    image: '/images/servo-kit.svg',
    description: 'Set of 5 servo motors of different torque ratings, including micro and standard sizes. Includes mounting brackets and hardware. Perfect for robotics and automation.',
    stock: 35,
    rating: 4.6,
    featured: false
  },
  {
    name: 'PCB Prototype Kit',
    category: 'Tools',
    price: 2489,
    image: '/images/pcb-kit.svg',
    description: 'Complete PCB prototyping kit including 10 double-sided PCBs, etching solution, drill bits, and transfer paper. Everything needed to create your own circuit boards.',
    stock: 18,
    rating: 4.3,
    featured: false
  },
  {
    name: 'PIC Microcontroller Kit',
    category: 'Microcontrollers',
    price: 2738,
    image: '/images/pic-kit.svg',
    description: 'Development kit for PIC microcontrollers including PICkit programmer, assorted PIC chips, and tutorial materials. Great for learning embedded programming.',
    stock: 15,
    rating: 4.4,
    featured: false
  },
  {
    name: 'Rock Pi 4 Model B',
    category: 'Single Board Computers',
    price: 5809,
    image: '/images/rock-pi.svg',
    description: 'Powerful single board computer with Rockchip RK3399 six-core processor, up to 4GB RAM, and excellent multimedia capabilities. A great alternative to Raspberry Pi for demanding projects.',
    stock: 12,
    rating: 4.5,
    featured: false
  }
];

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://kishan:kishan9914@cluster0.u48ukcv.mongodb.net/bitnet-shop?retryWrites=true&w=majority&appName=Cluster0';
    await mongoose.connect(mongoUri);
    console.log('MongoDB Atlas Connected for seeding...');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const seedProducts = async () => {
  try {
    console.log('🌱 Starting to seed products...');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');
    
    // Insert new products
    const products = await Product.insertMany(productsData);
    console.log(`✅ Successfully seeded ${products.length} products`);
    
    console.log('📦 Featured products:', products.filter(p => p.featured).length);
    console.log('🏷️  Categories:', [...new Set(products.map(p => p.category))]);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

const runSeed = async () => {
  await connectDB();
  await seedProducts();
};

// Run the seed if this file is executed directly
if (require.main === module) {
  runSeed();
}

module.exports = { seedProducts, productsData }; 