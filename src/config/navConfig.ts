export const navConfig = {
  admin: [
    { name: "Dashboard", path: "/admin" },
    { name: "Products", path: "/admin/products" },
    { name: "Categories", path: "/admin/categories" },
    { name: "Orders", path: "/admin/orders" },
  ],

  customer: [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    {name: "Categories", path: "/categories" },
    { name: "Cart", path: "/cart" },
    { name: "Orders", path: "/orders" },
    { name: "Profile", path: "/profile" }
  ],

  guest: [
    { name: "Home", path: "/" },
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
  ],
};