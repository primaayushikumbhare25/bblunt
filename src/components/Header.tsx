import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, Menu, X, ShoppingCart, ChevronDown } from "lucide-react";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    "Product",
    "Hair Care",
    "Hair Colour",
    "Hair Styling",
    "Salon",
  ];

  return (
    <header className="header">
      <div className="header-container">

   
        <div className="left-section">

        
          <button
            className="menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>

 
          <div className="logo">
            <img
              src="https://media4.ppl-media.com/static/purplle/img/landing-pages/b-blunt/bblunt-logo-new.png"
              alt="logo"
            />
          </div>

         
          <nav className="nav-links">
            {navLinks.map((item) => (
              <div className="nav-item" key={item}>
                <span>{item}</span>
                <ChevronDown size={16} />
              </div>
            ))}
          </nav>

        </div>

       
        <div className="actions">

        
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search For Hair Care"
            />
          </div>

          <div className="icon-group">
            <ShoppingCart />
            <span>Cart</span>
          </div>

          <div className="icon-group">
            <User />
            <span>Account</span>
          </div>

        </div>

      </div>

     
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="mobile-menu"
          //   initial={{ height: 0, opacity: 0 }}
          //   animate={{ height: "auto", opacity: 1 }}
          //   exit={{ height: 0, opacity: 0 }}
             >
            {navLinks.map((item) => (
              <a key={item} href="#">
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};

export default Header;
