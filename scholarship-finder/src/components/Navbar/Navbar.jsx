// import React from 'react';
// import logo from '../../assets/Images/logo.png'; // Adjust the path as necessary
// import { Link, useNavigate } from 'react-router-dom';
// import { FaBars } from 'react-icons/fa';
// import './Navbar.css';

// const Navbar = () => {
//   const isAuthenticated = localStorage.getItem('jwtoken') ? true : false;
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     // Clear user session
//     localStorage.removeItem('jwtoken');
//     navigate('/login');
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-container">
//         {/* Logo/App Name */}
//         <Link to="/" className="navbar-logo">
//           <img src={logo} alt="ScholarSeek Logo" className="logo-image" />
//         </Link>

//         {/* Mobile Menu Toggle */}
//         <div className="menu-icon">
//           <FaBars />
//         </div>

//         {/* Navigation Links */}
//         <ul className="nav-menu">
//           <li className="nav-item">
//             <Link to="/" className="nav-links">
//               Home
//             </Link>
//           </li>

//           {isAuthenticated ? (
//             <>
//               <li className="nav-item">
//                 <Link to="/profile" className="nav-links">
//                   Profile
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <button onClick={handleLogout} className="nav-links logout-btn">
//                   Logout
//                 </button>
//               </li>
//             </>
//           ) : (
//             <li className="nav-item">
//               <Link to="/login" className="nav-links">
//                 Login/Signup
//               </Link>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from 'react';
import logo from '../../assets/Images/logo.png';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [click, setClick] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAuthenticated = localStorage.getItem('jwtoken') ? true : false;
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  const handleLogout = () => {
    localStorage.removeItem('jwtoken');
    navigate('/login');
    closeMobileMenu();
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo/App Name */}
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <img src={logo} alt="ScholarSeek Logo" className="logo-image" />
        </Link>

        {/* Mobile Menu Toggle */}
        <div className="menu-icon" onClick={handleClick}>
          {click ? <FaTimes /> : <FaBars />}
        </div>

        {/* Navigation Links */}
        <ul className={click ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link 
              to="/" 
              className={`nav-links ${location.pathname === '/' ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              Home
            </Link>
          </li>

          {isAuthenticated ? (
            <>
              <li className="nav-item">
                <Link 
                  to="/profile" 
                  className={`nav-links ${location.pathname === '/profile' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Profile
                </Link>
              </li>
              <li className="nav-item">
                <button 
                  onClick={handleLogout} 
                  className="nav-links logout-btn"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li className="nav-item">
              <Link 
                to="/login" 
                className={`nav-links ${location.pathname === '/login' ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Login/Signup
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;