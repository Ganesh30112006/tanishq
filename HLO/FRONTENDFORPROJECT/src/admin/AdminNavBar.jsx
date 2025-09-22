import { Routes, Route, Link } from 'react-router-dom';
import './admin.css';
import AdminHome from './AdminHome';
import ViewCustomers from './ViewCustomers';
import AdminLogin from './AdminLogin';
import { useAuth } from '../contextapi/AuthContext';
import AddPost from './AddPost'; // Assuming AddPost component exists
import ViewAllPosts from './ViewallPosts'; // Assuming ViewAllPosts component exists

export default function AdminNavBar() {
  const { setIsAdminLoggedIn } = useAuth();

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo">Welcome Admin</div>
        <ul className="nav-links">
          <li><Link to="/adminhome">Home</Link></li>
          <li><Link to="/viewallcustomers">View All Customers</Link></li>

          <li className="dropdown">
            <span>Post▾</span>
            <ul className="dropdown-menu">
              <li><Link to="/addpost">Add</Link></li>
              <li><Link to="/viewallposts">View All</Link></li>
            </ul>
          </li>

          <li><Link to="/adminlogin" onClick={handleLogout}>Logout</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/adminhome" element={<AdminHome />} exact />
        <Route path="/viewallcustomers" element={<ViewCustomers />} exact />

        <Route path="/addpost" element={<AddPost />} exact />
        <Route path="/viewallposts" element={<ViewAllPosts />} exact />

        <Route path="/adminlogin" element={<AdminLogin />} exact />
      </Routes>
    </div>
  );
}
