import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import ProductsPage from "../pages/Products/Products";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import CategoryProducts from "../pages/Categories/CategoryProducts";
import Profile from "../pages/Profile/Profile";
import Cart from "../pages/Cart/Cart";
import Orders from "../pages/Profile/Orders";

// Admin
import Dashboard from "../pages/Admin/Dashboard";
import Categories from "../pages/Admin/Categories";
import Products from "../pages/Admin/Products";
import AdOrders from "../pages/Admin/Orders";
// Guards
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* ================= PUBLIC ================= */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/products" element={<ProductsPage />} />
      <Route
        path="/products/:productId"
        element={<ProductDetails />}
      />

      <Route
        path="/categories"
        element={<CategoryProducts />}
      />

      <Route
  path="/cart"
  element={
    <ProtectedRoute>
      <Cart />
    </ProtectedRoute>
  }
/>

<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>

      {/* ================= USER PROTECTED ================= */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
      {/* ================= ADMIN ================= */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/categories"
        element={
          <AdminRoute>
            <Categories />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/products"
        element={
          <AdminRoute>
            <Products />
          </AdminRoute>
      
        }
      />
      <Route
  path="/admin/orders"
  element={
    <AdminRoute>
      <AdOrders />
    </AdminRoute>
  }
/>
    </Routes>
  );
}