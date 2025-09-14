import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 mb-0">

      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white font-bold text-lg">
          Home
        </Link>
        <div className="flex space-x-4">
          <Link to="/predicted-prices" className="text-white">
            Predict Prices
          </Link>
          <Link to="/about-us" className="text-white">
            About Us
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
