import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, Menu, X, ShoppingCart } from "lucide-react";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Product", href: "#" },
    { name: "Hair Care", href: "#" },
    { name: "Hair Colour", href: "#" },
    { name: "Styling", href: "#" },
    { name: "Combos", href: "#" },
    { name: "Concerns", href: "#concerns" },
  ];

  return (
    <header className="header">
      <div className="header-container">
        {/* Mobile Menu Button */}
        <button className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Logo */}

        <div className="left-section">
          <motion.a className="logo">
            <img
              src="https://media4.ppl-media.com/static/purplle/img/landing-pages/b-blunt/bblunt-logo-new.png"
              alt="logo"
            />
          </motion.a>

          <nav className="nav-links">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Icons */}
        <div className="actions">
          <Search />
          <ShoppingCart />
          <h2>Cart</h2>
          <User />
          <h2>Account</h2>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
