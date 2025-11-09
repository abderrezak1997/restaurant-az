# Restaurant AZ - Backend API

Backend API server for Restaurant AZ built with Node.js, Express, and PostgreSQL.

## Features

- **RESTful API** for menu items and orders
- **PostgreSQL** database integration
- **JWT Authentication** for admin routes
- **Express Validator** for input validation
- **CORS** enabled for frontend communication
- **PM2** ready for production deployment

## Tech Stack

- Node.js 18+
- Express.js
- PostgreSQL
- JWT (JSON Web Tokens)
- bcryptjs for password hashing

## Prerequisites

- Node.js 18 or higher
- PostgreSQL 12 or higher
- npm or yarn

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
```bash
cp .env.example .env
```

Edit `.env` and configure your database credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=restaurant_az
DB_USER=restaurant_admin
DB_PASSWORD=your_secure_password

PORT=5000
NODE_ENV=development

JWT_SECRET=your_jwt_secret_key
ADMIN_PASSWORD=admin123

FRONTEND_URL=http://localhost:5173
```

3. **Set up database:**
```bash
npm run setup-db
```

This will create tables and seed initial menu data.

4. **Start development server:**
```bash
npm run dev
```

Or for production:
```bash
npm start
```

## API Endpoints

### Health Check
- `GET /api/health` - Check API status

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token

### Menu Items
- `GET /api/menu` - Get all menu items (grouped by category)
- `GET /api/menu/:category` - Get items by category (pizzas/tacos)
- `POST /api/menu` - Add new menu item (admin only)
- `DELETE /api/menu/:id` - Delete menu item (admin only)

### Orders
- `GET /api/orders` - Get all orders (admin only)
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id/status` - Update order status (admin only)
- `DELETE /api/orders/:id` - Delete order (admin only)

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # PostgreSQL connection
│   ├── middleware/
│   │   └── auth.js              # JWT authentication
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   ├── menu.js              # Menu management routes
│   │   └── orders.js            # Order management routes
│   ├── scripts/
│   │   └── setupDatabase.js     # Database setup script
│   └── server.js                # Express server
├── .env.example                 # Environment variables template
├── ecosystem.config.js          # PM2 configuration
└── package.json
```

## Database Schema

### Tables

1. **menu_items** - Stores pizzas and tacos
   - id, category, name, description, price, image, created_at

2. **orders** - Stores customer orders
   - id, customer_name, order_type, table_number, status, total, timestamp

3. **order_items** - Links orders to menu items
   - id, order_id, menu_item_id, quantity, price

## Production Deployment

1. **Install PM2:**
```bash
sudo npm install -g pm2
```

2. **Start with PM2:**
```bash
pm2 start ecosystem.config.js
```

3. **Save PM2 configuration:**
```bash
pm2 save
pm2 startup
```

4. **Monitor logs:**
```bash
pm2 logs restaurant-az-api
```

## Security Notes

- Change `JWT_SECRET` to a strong random string in production
- Use environment variables for all sensitive data
- Keep `.env` file out of version control
- Use HTTPS in production
- Implement rate limiting for production

## Troubleshooting

**Database connection fails:**
- Check PostgreSQL is running: `sudo systemctl status postgresql`
- Verify credentials in `.env`
- Check `pg_hba.conf` authentication settings

**PM2 doesn't start:**
- Check logs: `pm2 logs`
- Verify Node.js version: `node --version`
- Ensure all dependencies are installed

## License

ISC
