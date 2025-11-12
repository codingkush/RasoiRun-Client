
import React, { useContext, useState, useEffect } from "react";
import "./Menubar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { useLocation } from "react-router-dom";

const Menubar = ({ isContact }) => {
  const [active, setActive] = useState("home");
  // Initialize `scrolled` true on non-contact pages so blur/background matches Home on Explore
  const [scrolled, setScrolled] = useState(!isContact);
  const location = useLocation();

  // ADDED: derive active tab from current pathname so navbar reflects route (e.g., Explore page shows Explore active)
  useEffect(() => {
    const path = location.pathname;
    if (path === "/") setActive("home");
    else if (path.startsWith("/explore")) setActive("explore");
    else if (path.startsWith("/contact")) setActive("contact-us");
    else if (path.startsWith("/food")) setActive("");
    else setActive("");
  }, [location.pathname]);
  const { quantities, token, setToken, setQuantities } =
    useContext(StoreContext);

  const uniqueItemsInCart = Object.values(quantities).filter(
    (qty) => qty > 0
  ).length;

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setQuantities({});
    navigate("/");
  };

  //  scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ADDED: when route changes (isContact or pathname), ensure non-contact pages display the scrolled/blur style immediately
  useEffect(() => {
    setScrolled(!isContact);
  }, [isContact, location.pathname]);

  // If not on contact page, make navbar fixed to top so it stays visible
  const fixedClass = isContact ? "" : "fixed-top";
  // Ensure non-contact pages always show the 'scrolled' (blurred) style so the navbar looks the same as Home
  const scrolledClass = !isContact || scrolled;
  return (
    <nav className={`navbar navbar-expand-lg ${fixedClass} ${scrolledClass ? "scrolled" : ""}`}>
      <div className="container">
        <Link to="/">
          <img
            src={assets.logo}
            alt=""
            className="mx-4"
            height={58}
            width={68}
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className={
                  active === "home" ? "nav-link fw-bold active" : "nav-link"
                }
                to="/"
                onClick={() => setActive("home")}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={
                  active === "explore" ? "nav-link fw-bold active" : "nav-link"
                }
                to="/explore"
                onClick={() => setActive("explore")}
              >
                Explore
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={
                  active === "contact-us"
                    ? "nav-link fw-bold active"
                    : "nav-link"
                }
                to="/contact"
                onClick={() => setActive("contact-us")}
              >
                Contact us
              </Link>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-4">
            <Link to={`/cart`}>
              <div className="position-relative">
                <img
                  src={assets.cart}
                  alt=""
                  height={28}
                  width={28}
                  className="position-relative"
                />
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning">
                  {uniqueItemsInCart}
                </span>
              </div>
            </Link>
            {!token ? (
              <>
                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
                <button
                  className="btn btn-outline-success btn-sm"
                  onClick={() => navigate("/register")}
                >
                  Register
                </button>
              </>
            ) : (
              <div className="dropdown text-end">
                <a
                  href="#"
                  className="d-block link-body-emphasis text-decoration-none dropdown-toggle"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img
                    src={assets.profile}
                    alt=""
                    width={32}
                    height={32}
                    className="rounded-circle"
                  />
                </a>
                <ul className="dropdown-menu text-small">
                  <li
                    className="dropdown-item"
                    onClick={() => navigate("/myorders")}
                  >
                    Orders
                  </li>
                  <li className="dropdown-item" onClick={logout}>
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Menubar;


//old code

// import React, { useContext, useState , useEffect } from "react";
// import "./Menubar.css";
// import { assets } from "../../assets/assets";
// import { Link, useNavigate } from "react-router-dom";
// import { StoreContext } from "../../context/StoreContext";

// const Menubar = () => {
//   const [active, setActive] = useState("home");
//   const { quantities, token, setToken, setQuantities } =
//     useContext(StoreContext);
//   const uniqueItemsInCart = Object.values(quantities).filter(
//     (qty) => qty > 0
//   ).length;
//   const navigate = useNavigate();

//   const logout = () => {
//     localStorage.removeItem("token");
//     setToken("");
//     setQuantities({});
//     navigate("/");
//   };
//   return (
//     <nav className="navbar navbar-expand-lg bg-body-tertiary">
//       <div className="container">
//         <Link to="/">
//           <img
//             src={assets.logo}
//             alt=""
//             className="mx-4"
//             height={58}
//             width={68}
//           />
//         </Link>
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarSupportedContent"
//           aria-controls="navbarSupportedContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>
//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item">
//               <Link
//                 className={
//                   active === "home" ? "nav-link fw-bold active" : "nav-link"
//                 }
//                 to="/"
//                 onClick={() => setActive("home")}
//               >
//                 Home
//               </Link>
//             </li>
//             <li className="nav-item">
//               <Link
//                 className={
//                   active === "explore" ? "nav-link fw-bold active" : "nav-link"
//                 }
//                 to="/explore"
//                 onClick={() => setActive("explore")}
//               >
//                 Explore
//               </Link>
//             </li>
//             <li className="nav-item">
//               <Link
//                 className={
//                   active === "contact-us"
//                     ? "nav-link fw-bold active"
//                     : "nav-link"
//                 }
//                 to="/contact"
//                 onClick={() => setActive("contact-us")}
//               >
//                 Contact us
//               </Link>
//             </li>
//           </ul>
//           <div className="d-flex align-items-center gap-4">
//             <Link to={`/cart`}>
//               <div className="position-relative">
//                 <img
//                   src={assets.cart}
//                   alt=""
//                   height={28}
//                   width={28}
//                   className="position-relative"
//                 />
//                 <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning">
//                   {uniqueItemsInCart}
//                 </span>
//               </div>
//             </Link>
//             {!token ? (
//               <>
//                 <button
//                   className="btn btn-outline-primary btn-sm"
//                   onClick={() => navigate("/login")}
//                 >
//                   Login
//                 </button>
//                 <button
//                   className="btn btn-outline-success btn-sm"
//                   onClick={() => navigate("/register")}
//                 >
//                   Register
//                 </button>
//               </>
//             ) : (
//               <div className="dropdown text-end">
//                 <a
//                   href="#"
//                   className="d-block link-body-emphasis text-decoration-none dropdown-toggle"
//                   data-bs-toggle="dropdown"
//                   aria-expanded="false"
//                 >
//                   <img
//                     src={assets.profile}
//                     alt=""
//                     width={32}
//                     height={32}
//                     className="rounded-circle"
//                   />
//                 </a>
//                 <ul className="dropdown-menu text-small">
//                   <li
//                     className="dropdown-item"
//                     onClick={() => navigate("/myorders")}
//                   >
//                     Orders
//                   </li>
//                   <li className="dropdown-item" onClick={logout}>
//                     Logout
//                   </li>
//                 </ul>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Menubar;





