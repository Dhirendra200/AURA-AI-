import React from "react";

const Logo = ({ className = "h-10 w-10" }) => {
  return (
    <img 
      src="/logo.png" 
      alt="AURA Logo" 
      className={`${className} object-contain`} 
    />
  );
};

export default Logo;