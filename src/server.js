import 'dotenv/config';
import express from 'express';
import sequelize from './config/database.js';
import { adminJs, buildAdminRouter } from './admin/index.js';
import authRoutes from './routes/auth.js';
import './models/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

const adminRouter = buildAdminRouter();
app.use(adminJs.options.rootPath, adminRouter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', authRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/', (req, res) => res.redirect('/admin'));

// CSS injection
app.get('/admin/custom.css', (req, res) => {
  res.setHeader('Content-Type', 'text/css');
  res.send(`
    /* ── TOP NAV BAR ── */
    nav, header, [class*="TopBar"], [class*="Navbar"], [class*="Header"] {
      background: #3b0764 !important;
      color: #ffffff !important;
    }
    nav *, header * {
      color: #ffffff !important;
    }

    /* ── SIDEBAR ── */
    [class*="Sidebar"], aside, [class*="Navigation"] {
      background: #ede9fe !important;
    }
    [class*="Sidebar"] *, aside *, [class*="Navigation"] * {
      color: #1e1b4b !important;
      font-weight: 500 !important;
    }
    [class*="Sidebar"] a:hover, aside a:hover {
      background: #ddd6fe !important;
      color: #4c1d95 !important;
    }

    /* ── DASHBOARD CARDS (white) ── */
    [class*="Card"], .sc-bdVTJa {
      background: #ffffff !important;
      border: 1px solid #ede9fe !important;
      box-shadow: 0 2px 8px rgba(124,58,237,0.08) !important;
    }

    /* ── MAIN CONTENT BG ── */
    main, [class*="Content"], [class*="Main"] {
      background: #f5f3ff !important;
    }

    /* ── COPYRIGHT FOOTER ── */
    body::after {
      content: '© 2024 Malsha Hansani | NSBM Green University ♥ All Rights Reserved';
      position: fixed;
      bottom: 0; left: 0; right: 0;
      background: linear-gradient(90deg, #4c1d95, #7c3aed, #4c1d95);
      color: #fff;
      text-align: center;
      padding: 8px;
      font-size: 12px;
      font-family: 'Inter', sans-serif;
      font-weight: 500;
      z-index: 99999;
    }
    body { padding-bottom: 36px !important; }
  `);
});

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established');
    await sequelize.sync({ alter: true });
    console.log('✅ Database models synced');
    app.listen(PORT, () => {
      console.log(`\n🚀 Server: http://localhost:${PORT}`);
      console.log(`🔧 Admin:  http://localhost:${PORT}/admin\n`);
    });
  } catch (error) {
    console.error('❌ Failed:', error);
    process.exit(1);
  }
};

start();