import React from "react";

export const Header = () => {
  return (
    <header className="header">
      <div className="header__inner container">
        <div className="logo">GadgetHub</div>
        <nav className="nav">
          <a href="#home" className="nav__link nav__link--active">
            Home
          </a>
          <a href="#catalog" className="nav__link">
            Catalog
          </a>
          <a href="#about" className="nav__link">
            About
          </a>
          <a href="#cart" className="nav__link">
            Cart
          </a>
        </nav>
        <button className="header__cta">Sign in</button>
      </div>
    </header>
  );
};
