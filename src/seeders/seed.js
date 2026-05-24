import dotenv from 'dotenv';
dotenv.config();

import sequelize from '../config/database.js';
import { User, Category, Product, Order, OrderItem, Setting } from '../models/index.js';

const seed = async () => {
  try {
    console.log('🌱 Starting database seed...');

    // Sync all models
    await sequelize.sync({ force: true });
    console.log('✅ Database synced');

    // Create Users
    const admin = await User.create({
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin',
    });

    const user1 = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      role: 'user',
    });

    const user2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'user123',
      role: 'user',
    });

    console.log('✅ Users created');

    // Create Categories
    const electronics = await Category.create({
      name: 'Electronics',
      description: 'Electronic gadgets and devices',
    });

    const clothing = await Category.create({
      name: 'Clothing',
      description: 'Fashion and apparel',
    });

    const books = await Category.create({
      name: 'Books',
      description: 'Books and educational materials',
    });

    console.log('✅ Categories created');

    // Create Products
    const laptop = await Product.create({
      name: 'MacBook Pro 14"',
      description: 'Apple MacBook Pro with M3 chip',
      price: 1999.99,
      stock: 15,
      categoryId: electronics.id,
    });

    const phone = await Product.create({
      name: 'iPhone 15 Pro',
      description: 'Latest iPhone with advanced camera system',
      price: 999.99,
      stock: 30,
      categoryId: electronics.id,
    });

    const tshirt = await Product.create({
      name: 'Premium Cotton T-Shirt',
      description: 'High quality 100% cotton t-shirt',
      price: 29.99,
      stock: 100,
      categoryId: clothing.id,
    });

    const jsBook = await Product.create({
      name: 'JavaScript: The Good Parts',
      description: 'Essential JavaScript programming guide',
      price: 39.99,
      stock: 50,
      categoryId: books.id,
    });

    console.log('✅ Products created');

    // Create Orders
    const order1 = await Order.create({
      userId: user1.id,
      status: 'delivered',
      totalAmount: 2039.98,
      shippingAddress: '123 Main St, New York, NY 10001',
    });

    await OrderItem.create({
      orderId: order1.id,
      productId: laptop.id,
      quantity: 1,
      unitPrice: 1999.99,
      subtotal: 1999.99,
    });

    await OrderItem.create({
      orderId: order1.id,
      productId: jsBook.id,
      quantity: 1,
      unitPrice: 39.99,
      subtotal: 39.99,
    });

    const order2 = await Order.create({
      userId: user2.id,
      status: 'processing',
      totalAmount: 1059.97,
      shippingAddress: '456 Oak Ave, Los Angeles, CA 90001',
    });

    await OrderItem.create({
      orderId: order2.id,
      productId: phone.id,
      quantity: 1,
      unitPrice: 999.99,
      subtotal: 999.99,
    });

    await OrderItem.create({
      orderId: order2.id,
      productId: tshirt.id,
      quantity: 2,
      unitPrice: 29.99,
      subtotal: 59.98,
    });

    const order3 = await Order.create({
      userId: user1.id,
      status: 'pending',
      totalAmount: 29.99,
      shippingAddress: '123 Main St, New York, NY 10001',
    });

    await OrderItem.create({
      orderId: order3.id,
      productId: tshirt.id,
      quantity: 1,
      unitPrice: 29.99,
      subtotal: 29.99,
    });

    console.log('✅ Orders created');

    // Create Settings
    await Setting.bulkCreate([
      { key: 'site_name',        value: 'My eCommerce Store',     description: 'Website display name',    isPublic: true },
      { key: 'currency',         value: 'USD',                    description: 'Default currency',         isPublic: true },
      { key: 'tax_rate',         value: '0.08',                   description: 'Tax rate (8%)',            isPublic: false },
      { key: 'shipping_fee',     value: '9.99',                   description: 'Default shipping fee',     isPublic: true },
      { key: 'free_shipping_min',value: '100',                    description: 'Min order for free ship',  isPublic: true },
      { key: 'support_email',    value: 'support@example.com',    description: 'Customer support email',   isPublic: true },
      { key: 'maintenance_mode', value: 'false',                  description: 'Enable maintenance mode',  isPublic: false },
    ]);

    console.log('✅ Settings created');
    console.log('\n🎉 Seed completed successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📧 Admin: ${admin.email} / password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    console.log(`📧 User:  john@example.com / password: user123`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seed();
