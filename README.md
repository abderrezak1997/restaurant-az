# resturand AZ

A modern, fully responsive restaurant website for ordering pizza and tacos with real-time admin panel for managing orders. Prices displayed in Algerian Dinar (DZD).

## Features

### Customer Interface
- **Beautiful Menu**: Browse pizzas and tacos with high-quality food images
- **Shopping Cart**: Add/remove items with real-time price calculation
- **Order Types**: Choose between Home Delivery or Dine-In (with table number)
- **Smooth Animations**: Engaging UI with fade-in, slide-up, and hover effects
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices

### Admin Panel
- **Secure Authentication**: Password-protected admin access
- **Order Dashboard**: Real-time statistics and order overview
- **Order Management**: Update order status through workflow (Pending → Preparing → Ready → Completed)
- **Filter Orders**: View orders by status
- **Order History**: Complete order details with customer info and items
- **Menu Management**: Add and delete menu items (pizzas and tacos) with live updates
- **Tab Navigation**: Switch between Orders and Menu management

### Design Features
- **Animated Background**: Dynamic photo slideshow with floating shapes and gradients
- **Modern UI**: Gradient backgrounds, shadow effects, and smooth transitions
- **Animations**: Custom CSS animations for enhanced user experience (fade-in, slide-up, float)
- **Images**: Real food photography from Unsplash
- **Currency**: All prices in Algerian Dinar (DZD) with proper formatting
- **Icons**: Beautiful Lucide React icons throughout
- **Visual Effects**: Floating shapes, pattern overlays, and smooth photo transitions

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown in the terminal (usually http://localhost:5173)

## Usage

### Customer Side
1. Enter your name
2. Choose order type (Home Delivery or Dine-In with table number)
3. Browse pizzas or tacos
4. Add items to your cart
5. Review and place your order

### Admin Side
1. Click "Admin Panel" button or navigate to `/admin`
2. Login with password: **admin123**
3. View order statistics and manage orders
4. Update order status or delete completed orders
5. Switch to "Menu" tab to add or delete menu items
6. Add new pizzas or tacos with name, description, price, and image URL

## Technologies Used

### Frontend
- **React 18**: Modern UI library
- **React Router**: Client-side routing
- **Vite**: Fast build tool and dev server
- **TailwindCSS**: Utility-first CSS framework
- **Lucide Icons**: Beautiful icon library

### Backend (for Production)
- **Node.js & Express**: API server
- **PostgreSQL**: Relational database
- **JWT**: Secure authentication
- **PM2**: Process manager
- **Nginx**: Web server and reverse proxy

## Price Range

- **Pizzas**: 1,740 - 2,277 DZD
- **Tacos**: 1,071 - 1,473 DZD

## Project Structure

```
restaurant-az/
├── src/                      # Frontend React application
├── backend/                  # Backend API server
│   ├── src/
│   │   ├── routes/          # API endpoints
│   │   ├── config/          # Database configuration
│   │   └── server.js        # Express server
│   └── package.json
├── database/                 # Database schema and seeds
│   ├── schema.sql
│   └── seed.sql
├── nginx.conf               # Nginx configuration
├── DEPLOYMENT_GUIDE_AR.md   # Full deployment guide (Arabic)
└── QUICK_START_AR.md        # Quick start guide (Arabic)
```

## Deployment

This project includes a complete backend API and deployment configuration for production use on Ubuntu VM with PostgreSQL.

### Quick Links:
- 📖 **[Full Deployment Guide (Arabic)](DEPLOYMENT_GUIDE_AR.md)** - Complete step-by-step deployment instructions
- 🚀 **[Quick Start Guide (Arabic)](QUICK_START_AR.md)** - Fast setup for development and deployment
- 🔧 **[Backend README](backend/README.md)** - API documentation and backend setup

### For Production Deployment:
1. Set up Ubuntu VM with PostgreSQL
2. Deploy backend API with PM2
3. Build and deploy frontend
4. Configure Nginx as reverse proxy

See `DEPLOYMENT_GUIDE_AR.md` for detailed instructions in Arabic.
