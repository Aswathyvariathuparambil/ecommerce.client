import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROLES } from "../../config/roles";

function Navbar() {
  const { role, logout } = useAuth();
const isAdmin = role === ROLES.ADMIN;
const isCustomer = role === ROLES.CUSTOMER;
const isGuest = role === null;
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Link
          to="/"
          className="text-2xl font-black tracking-wider text-white"
        >
          ShopSphere
        </Link>

        <nav className="hidden md:flex gap-8">

          <Link to="/">Home</Link>

          

          {isCustomer && (
            <>
              <Link to="/orders">Orders</Link>
              <Link to="/products">Products</Link>
              <Link to="/profile">Profile</Link>
              <Link to ="/categories">Categories</Link>
            </>
          )}
    
          {isAdmin && (
            <>
              <Link to="/admin">Dashboard</Link>
              <Link to="/admin/categories">Categories</Link>
              <Link to="/admin/products">Products</Link>
              <Link to="/admin/orders">Orders</Link>
            </>
          )}
          {isGuest && (
            <>
              <Link to="/products">Products</Link>
              <Link to ="/categories">Categories</Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-4">
          
         <  Link to={isGuest ? "/login" : "/cart"}>
           Cart
            </Link>

          {isGuest && (
            <>
              
              <Link to="/login">
                Login
              </Link>
                
              <Link to="/register">
                Register
              </Link>
            </>
          )}

          {!isGuest && (
            <button onClick={logout}>
              Logout
            </button>
          )}

        </div>

      </div>
    </header>
  );
}

export default Navbar;