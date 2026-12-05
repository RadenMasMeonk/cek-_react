import React from 'react';
import { Link } from 'react-router-dom';
import imageAI from './Images/image_14aac482.jpg';
import './navbar.css';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useState } from 'react';
import Header from './header.jsx'


const Navbar = () => {
  const [data,setdata] = useState(false);
  const [menu,setmenu] = useState(false);

  const InputHandler = () => {
    setdata(!data);
  }
  const MenuHandler = () => {
    setmenu(!menu);
  }
  const navItems = [
  { label: "Home", path: "/" },
  { label: "Contact", path: "/contact" },
  { label: "Privacy", path: "/privacy" },
  { label: "Login", path: "/login" },
  { label: "Signup", path: "/signup" },
];

  return (
    <>
    <Header/>
    <div className="navbar_container">
      {/* Baris 1: Search Bar & Tombol Close */}
      

      {/* Baris 2: Menu Kiri, Logo Tengah, Ikon Kanan */}
      <div className="navbar_div">
        <MenuIcon onClick = {MenuHandler} />

        <div className="navbar_main">
          <div className="search_box">
            <div className={data ? "search_input active" : "search_input"}>
              <input type="text" placeholder="Search here" />
          <SearchIcon onClick={() => {}} />
            <CloseIcon onClick={InputHandler} />
              </div>
          
        </div>
        </div>

        <div className="badSearch">
          <SearchIcon onClick={InputHandler} />
          <ShoppingBagOutlinedIcon  onClick={() => {}}/>
          <div className="navbar_logo">
          <img src={imageAI} alt="Stormbound Samurai" />
        </div>
        </div>
      </div>

      {/* Baris 3: Menu Link Navigasi */}
      {/* Baris 3: Menu Horizontal */}
<nav className="navbar_links">
  <div className="navbar_menu">
    {navItems.map((item) => (
      <Link key={item.path} to={item.path} className="navbar_link1">
        {item.label}
      </Link>
    ))}
  </div>
</nav>

{/* Side Menu Drawer */}
<div className={menu ? "side_menu active" : "side_menu"}>
  <div className="side_menu_header">
    <span>Menu</span>
    <CloseIcon onClick={MenuHandler} />
  </div>
  {navItems.map((item) => (
    <Link
      key={item.path}
      to={item.path}
      className="side_menu_link"
      onClick={MenuHandler}
    >
      {item.label}
    </Link>
  ))}
</div>

{menu && <div className="side_menu_overlay" onClick={MenuHandler}></div>}
    </div>
    </>
  );
};

export default Navbar;