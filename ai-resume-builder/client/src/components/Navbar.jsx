import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { useState } from "react";
import { MenuIcon, XIcon } from "@heroicons/react/outline";

const Navbar = () => {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-bold hover:text-gray-200">
              AI Resume Builder
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-4">
            <Link to="/" className="hover:bg-blue-700 px-3 py-2 rounded">
              Home
            </Link>
            <Link
              to="/generate"
              className="hover:bg-blue-700 px-3 py-2 rounded"
            >
              Generate Resume
            </Link>
            <Link to="/history" className="hover:bg-blue-700 px-3 py-2 rounded">
              History
            </Link>
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="hover:bg-blue-700 px-3 py-2 rounded"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="hover:bg-blue-700 px-3 py-2 rounded"
                >
                  Signup
                </Link>
              </>
            ) : (
              <>
                <span className="px-3 py-2 rounded bg-blue-500">
                  {user?.email || "User"}
                </span>
                <button
                  onClick={handleLogout}
                  className="hover:bg-blue-700 px-3 py-2 rounded bg-red-500"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Hamburger Menu */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isOpen ? (
                <XIcon className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden space-y-2 px-4 pb-4">
            <Link
              to="/"
              className="block hover:bg-blue-700 px-3 py-2 rounded"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/generate"
              className="block hover:bg-blue-700 px-3 py-2 rounded"
              onClick={() => setIsOpen(false)}
            >
              Generate Resume
            </Link>
            <Link
              to="/history"
              className="block hover:bg-blue-700 px-3 py-2 rounded"
              onClick={() => setIsOpen(false)}
            >
              History
            </Link>
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="block hover:bg-blue-700 px-3 py-2 rounded"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block hover:bg-blue-700 px-3 py-2 rounded"
                  onClick={() => setIsOpen(false)}
                >
                  Signup
                </Link>
              </>
            ) : (
              <>
                <span className="block px-3 py-2 rounded bg-blue-500">
                  {user?.email || "User"}
                </span>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left hover:bg-blue-700 px-3 py-2 rounded bg-red-500"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
