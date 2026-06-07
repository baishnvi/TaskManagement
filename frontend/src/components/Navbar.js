import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="nav-logo">TaskManager</h1>
        {user && (
          <div className="nav-right">
            <span className="nav-user">Hello, {user.name}</span>
            <button onClick={logout} className="btn btn-logout">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
