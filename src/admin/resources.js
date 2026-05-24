import { User, Category, Product, Order, OrderItem, Setting } from '../models/index.js';

// Helper to check if current admin user has a role
const isAdmin = (context) => context.currentAdmin?.role === 'admin';

// ─── USER RESOURCE ────────────────────────────────────────────────────────────
export const userResource = {
  resource: User,
  options: {
    // Only admins can see and manage Users
    navigation: { name: 'User Management', icon: 'User' },
    actions: {
      list:   { isAccessible: isAdmin },
      show:   { isAccessible: isAdmin },
      new:    { isAccessible: isAdmin },
      edit:   { isAccessible: isAdmin },
      delete: { isAccessible: isAdmin },
    },
    properties: {
      password: { isVisible: false }, // Hide password everywhere
      encryptedPassword: { isVisible: false },
      role: {
        availableValues: [
          { value: 'admin', label: 'Admin' },
          { value: 'user',  label: 'Regular User' },
        ],
      },
    },
    listProperties: ['id', 'name', 'email', 'role', 'isActive', 'createdAt'],
    showProperties: ['id', 'name', 'email', 'role', 'isActive', 'createdAt', 'updatedAt'],
    editProperties: ['name', 'email', 'password', 'role', 'isActive'],
    filterProperties: ['name', 'email', 'role', 'isActive'],
  },
};

// ─── CATEGORY RESOURCE ────────────────────────────────────────────────────────
export const categoryResource = {
  resource: Category,
  options: {
    navigation: { name: 'Catalog', icon: 'Tag' },
    actions: {
      list:   { isAccessible: () => true },
      show:   { isAccessible: () => true },
      new:    { isAccessible: isAdmin },
      edit:   { isAccessible: isAdmin },
      delete: { isAccessible: isAdmin },
    },
    listProperties: ['id', 'name', 'description', 'isActive', 'createdAt'],
    editProperties: ['name', 'description', 'isActive'],
    filterProperties: ['name', 'isActive'],
  },
};

// ─── PRODUCT RESOURCE ─────────────────────────────────────────────────────────
export const productResource = {
  resource: Product,
  options: {
    navigation: { name: 'Catalog', icon: 'ShoppingCart' },
    actions: {
      list:   { isAccessible: () => true },
      show:   { isAccessible: () => true },
      new:    { isAccessible: isAdmin },
      edit:   { isAccessible: isAdmin },
      delete: { isAccessible: isAdmin },
    },
    properties: {
      categoryId: {
        reference: 'Category',
        isVisible: { list: true, show: true, edit: true, filter: true },
      },
      price: {
        type: 'currency',
      },
    },
    listProperties: ['id', 'name', 'price', 'stock', 'categoryId', 'isActive'],
    showProperties: ['id', 'name', 'description', 'price', 'stock', 'imageUrl', 'categoryId', 'isActive', 'createdAt'],
    editProperties: ['name', 'description', 'price', 'stock', 'imageUrl', 'categoryId', 'isActive'],
    filterProperties: ['name', 'categoryId', 'isActive', 'price'],
  },
};

// ─── ORDER RESOURCE ───────────────────────────────────────────────────────────
export const orderResource = {
  resource: Order,
  options: {
    navigation: { name: 'Orders', icon: 'Package' },
    actions: {
      list: {
        isAccessible: () => true,
        // Regular users only see their own orders (handled via before hook)
        before: async (request, context) => {
          if (context.currentAdmin?.role !== 'admin') {
            request.query = {
              ...request.query,
              'filters.userId': context.currentAdmin?.id,
            };
          }
          return request;
        },
      },
      show:   { isAccessible: () => true },
      new:    { isAccessible: isAdmin },
      edit:   { isAccessible: isAdmin },
      delete: { isAccessible: isAdmin },
    },
    properties: {
      userId: {
        reference: 'User',
      },
      status: {
        availableValues: [
          { value: 'pending',    label: '⏳ Pending' },
          { value: 'processing', label: '⚙️ Processing' },
          { value: 'shipped',    label: '🚚 Shipped' },
          { value: 'delivered',  label: '✅ Delivered' },
          { value: 'cancelled',  label: '❌ Cancelled' },
        ],
      },
    },
    listProperties: ['id', 'userId', 'status', 'totalAmount', 'createdAt'],
    showProperties: ['id', 'userId', 'status', 'totalAmount', 'shippingAddress', 'notes', 'createdAt', 'updatedAt'],
    editProperties: ['userId', 'status', 'totalAmount', 'shippingAddress', 'notes'],
    filterProperties: ['userId', 'status', 'createdAt'],
  },
};

// ─── ORDER ITEM RESOURCE ──────────────────────────────────────────────────────
export const orderItemResource = {
  resource: OrderItem,
  options: {
    navigation: { name: 'Orders', icon: 'List' },
    actions: {
      list:   { isAccessible: () => true },
      show:   { isAccessible: () => true },
      new:    { isAccessible: isAdmin },
      edit:   { isAccessible: isAdmin },
      delete: { isAccessible: isAdmin },
    },
    properties: {
      orderId:   { reference: 'Order' },
      productId: { reference: 'Product' },
    },
    listProperties: ['id', 'orderId', 'productId', 'quantity', 'unitPrice', 'subtotal'],
    editProperties: ['orderId', 'productId', 'quantity', 'unitPrice', 'subtotal'],
    filterProperties: ['orderId', 'productId'],
  },
};

// ─── SETTING RESOURCE ─────────────────────────────────────────────────────────
export const settingResource = {
  resource: Setting,
  options: {
    navigation: { name: 'Configuration', icon: 'Settings' },
    // Only admins can see Settings
    actions: {
      list:   { isAccessible: isAdmin },
      show:   { isAccessible: isAdmin },
      new:    { isAccessible: isAdmin },
      edit:   { isAccessible: isAdmin },
      delete: { isAccessible: isAdmin },
    },
    listProperties: ['id', 'key', 'value', 'description', 'isPublic', 'updatedAt'],
    editProperties: ['key', 'value', 'description', 'isPublic'],
    filterProperties: ['key', 'isPublic'],
  },
};
