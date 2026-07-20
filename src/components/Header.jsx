import { FaShoppingCart, FaChevronDown } from "react-icons/fa";


const Header = ({ cartCount }) => {
  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <h1>logo</h1>
      </div>

      {/* Navigation */}
      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">About</a>

        <div className="dropdown">
          <button className="dropbtn">
            Shop <FaChevronDown />
          </button>

          <div className="dropdown-content">
            <a href="#">All Watches</a>
            <a href="#">Apple Watches</a>
            <a href="#">Latest Launch</a>
          </div>
        </div>
      </nav>

      {/* Cart */}
      <div className="cart">
        <FaShoppingCart />
        <span>Cart</span>

        <div className="count">{cartCount}</div>
      </div>
    </header>
  );
};

export default Header;