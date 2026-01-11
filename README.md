# E-Commerce Application

A modern, full-featured e-commerce application built with React, TypeScript, and the DummyJSON API.

## 🚀 Features

### Core Functionality
- **Product Display**: Browse products with clean card layouts showing images, prices, ratings, and stock status
- **Search**: Real-time product search using the DummyJSON API
- **Filtering & Sorting**: Filter by categories and sort by name, price, or rating (ascending/descending)
- **Shopping Cart**: Add/remove items, adjust quantities, with persistent localStorage
- **Wishlist**: Save favorite products with localStorage persistence
- **User Authentication**: Secure login with JWT token management
- **Dashboard**: Protected admin area for product management (CRUD operations)

### Technical Features
- **React Context API**: Global state management for Auth, Cart, and Wishlist
- **Axios**: HTTP client with request interceptors for authentication
- **React Router**: Client-side routing with protected routes
- **LocalStorage**: Data persistence for cart, wishlist, and authentication
- **Responsive Design**: Mobile-first Tailwind CSS styling
- **Toast Notifications**: User-friendly feedback with Sonner

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Routing**: React Router DOM v7
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Build Tool**: Vite
- **API**: DummyJSON (https://dummyjson.com)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🔐 Authentication

Demo credentials for testing:
- **Username**: `emilys`
- **Password**: `emilyspass`

## 🎯 API Endpoints Used

### Products
- `GET /products` - Fetch all products
- `GET /products/{id}` - Fetch single product
- `GET /products/search?q={query}` - Search products
- `GET /products?sortBy={field}&order={asc|desc}` - Sort products
- `GET /products/categories` - Get all categories
- `GET /products/category-list` - Get category list
- `GET /products/category/{category}` - Get products by category
- `POST /products/add` - Add new product (simulated)
- `PUT /products/{id}` - Update product (simulated)
- `DELETE /products/{id}` - Delete product (simulated)

### Authentication
- `POST /user/login` - User login
- `GET /auth/me` - Get current user

## 📱 Pages & Routes

- `/` - Products listing (home page)
- `/cart` - Shopping cart
- `/wishlist` - Saved products
- `/login` - Authentication page
- `/dashboard` - Product management (protected route)

## 🎨 Features Breakdown

### 1. Products Display
- Grid layout with responsive design
- Product cards with images, titles, descriptions, prices
- Star ratings and stock indicators
- Discount badges for products on sale
- Quick add to cart and wishlist buttons

### 2. Cart Management
- View all cart items
- Increase/decrease quantities
- Remove items
- Order summary with subtotal, tax, and total
- Empty cart state with call-to-action
- Persistent across sessions

### 3. Wishlist
- Save favorite products
- Quick add to cart from wishlist
- Remove items from wishlist
- Empty wishlist state
- Persistent across sessions

### 4. Search & Filter
- Live search functionality
- Category-based filtering
- Sort by name, price, or rating
- Ascending/descending order toggle

### 5. Authentication
- JWT token-based authentication
- Protected routes
- Automatic token management
- Persistent login sessions
- User profile in navbar

### 6. Dashboard (Admin)
- Create new products
- Update existing products
- Delete products
- Modal-based forms
- Protected route (requires authentication)

## 💾 Local Storage

The application uses localStorage for:
- **cart**: Shopping cart items and quantities
- **wishlist**: Saved products
- **token**: Authentication JWT token

## 🎯 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── Cart.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── Products.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── Wishlist.tsx
│   └── App.tsx
├── contexts/
│   ├── AuthContext.tsx
│   ├── CartContext.tsx
│   └── WishlistContext.tsx
├── services/
│   └── api.ts
├── styles/
│   ├── index.css
│   ├── tailwind.css
│   └── theme.css
└── main.tsx
```

## 🔒 Authorization Rules

- Dashboard is only accessible to authenticated users
- Unauthenticated users are redirected to login page
- Auth token is automatically included in API requests
- Token is stored in localStorage for persistence

## 📝 Notes

- The DummyJSON API simulates CRUD operations for products
- Create, Update, and Delete operations return success responses but don't modify the actual database
- All data is mocked from DummyJSON
- Cart and wishlist data is stored locally in the browser

## 🤝 Contributing

This project is part of an assignment demonstrating:
- API consumption with Axios
- Global state management with Context API
- Authentication and protected routes
- Local storage for data persistence
- Clean, responsive UI design

## 📄 License

MIT License - Feel free to use this project for learning purposes.
