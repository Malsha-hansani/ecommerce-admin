import AdminJS from 'adminjs';
import AdminJSExpress from '@adminjs/express';
import AdminJSSequelize from '@adminjs/sequelize';
import { User, Order, Product } from '../models/index.js';
import sequelize from '../config/database.js';
import {
  userResource, categoryResource, productResource,
  orderResource, orderItemResource, settingResource,
} from './resources.js';

AdminJS.registerAdapter(AdminJSSequelize);

export const adminJs = new AdminJS({
  resources: [userResource, categoryResource, productResource, orderResource, orderItemResource, settingResource],
  rootPath: '/admin',
  branding: {
    companyName: '🛒 eCommerce Admin',
    logo: false,
    withMadeWithLove: false,
    theme: {
      colors: {
        primary100: '#4c1d95',
        primary80:  '#5b21b6',
        primary60:  '#6d28d9',
        primary40:  '#7c3aed',
        primary20:  '#8b5cf6',
        grey100:    '#000000',
        grey80:     '#1f2937',
        grey60:     '#374151',
        grey40:     '#6b7280',
        grey20:     '#f3f4f6',
        filterBg:   '#ede9fe',
        accent:     '#7c3aed',
        hoverBg:    '#ede9fe',
        border:     '#ddd6fe',
        sidebar:    '#ede9fe',
        nav:        '#4c1d95',
        navText:    '#ffffff',
      },
    },
  },
  dashboard: {
    handler: async () => {
      const [totalUsers, totalOrders, totalProducts, recentOrders, ordersByStatus] = await Promise.all([
        User.count(),
        Order.count(),
        Product.count({ where: { isActive: true } }),
        Order.findAll({ limit: 10, order: [['createdAt', 'DESC']], include: [{ model: User, as: 'user', attributes: ['name'] }] }),
        sequelize.query(`SELECT status, COUNT(*)::int AS count FROM orders GROUP BY status`, { type: sequelize.QueryTypes.SELECT }),
      ]);
      const totalRevenue = await Order.sum('totalAmount', { where: { status: 'delivered' } });
      return {
        totalUsers, totalOrders, totalProducts,
        totalRevenue: totalRevenue ? parseFloat(totalRevenue).toFixed(2) : '0.00',
        ordersByStatus,
        recentOrders: recentOrders.map((o) => ({ id: o.id, userName: o.user?.name ?? 'Unknown', status: o.status, totalAmount: o.totalAmount })),
      };
    },
  },
});

export const buildAdminRouter = () => {
  return AdminJSExpress.buildAuthenticatedRouter(
    adminJs,
    {
      authenticate: async (email, password) => {
        const user = await User.findOne({ where: { email, isActive: true } });
        if (!user) return null;
        const valid = await user.validatePassword(password);
        if (!valid) return null;
        return { id: user.id, email: user.email, role: user.role, name: user.name };
      },
      cookieName: 'adminjs',
      cookiePassword: process.env.SESSION_SECRET || 'session-secret-change-in-prod',
    },
    null,
    { resave: false, saveUninitialized: true, secret: process.env.SESSION_SECRET || 'session-secret-change-in-prod' }
  );
};