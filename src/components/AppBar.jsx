import React from "react";
import { Logo } from "../assets/index";
import { Link } from "react-router-dom";
function AppBar() {
  return (
    <div className="bg-transparent border-b border-primary p-2">
      <div className="flex items-center justify-between">
        {/* Left Logo */}

        <Link to="/">
          <img
            src={Logo}
            alt="Krishna Logo"
            className="h-16 md:h-14 lg:h-20 w-auto transition-all duration-300"
          />
        </Link>

        {/* Center Title on medium+ screens */}
        <div className="text-primary text-center px-2 flex-1">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-wide">
            Krishna Rental Generator
          </h2>
        </div>
      </div>
    </div>
  );
}

export default AppBar;
