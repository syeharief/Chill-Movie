import { useState } from "react";
import "../assets/Style/navbar.css";
import logo from "../img/logo/logo.png";
import profile from "../img/profile/profile1.png";
import { Link } from "react-router-dom";

export default function Navbar() {

  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">

      <div className="navbar-left">

        <div className="logo">
          <img src={logo} alt="logo" />
          <span>CHILL</span>
        </div>

        <nav className="nav-links">
          <Link to="/">Series</Link>
          <Link to="/">Film</Link>
          <Link to="/">Daftar Saya</Link>
        </nav>

      </div>


      <div className="navbar-right">

        <img
          src={profile}
          alt="profile"
          className="profile-img"
          onClick={() => setOpen(!open)}
        />

        {open && (
          <div className="dropdown">

            <Link to="/">Profil Saya</Link>

            <Link to="/">Ubah Premium</Link>

            <Link to="/">Keluar</Link>

          </div>
        )}

      </div>

    </header>
  );
}
