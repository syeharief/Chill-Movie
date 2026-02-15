import "../assets/Style/login.css";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import logo from "../img/logo/logo.png";
export default function Login() {
  return (
    <div className="login-page">
      <div className="login-card">

        {/* HEADER */}
        <div className="login-header">
          <img src={logo} alt="CHILL Logo" className="login-logo" />
          <h2 className="login-title">Masuk</h2>
          <p className="subtitle">Selamat datang kembali!</p>
        </div>

        <div className="input-group">
          <label>Username</label>
          <input type="text" placeholder="Masukkan username" />
        </div>

        <div className="input-group">
          <label>Kata Sandi</label>
          <input type="password" placeholder="Masukkan kata sandi" />
        </div>

        <div className="row-links">
          <span>  Belum punya akun?{" "} <Link to="/register">Daftar</Link></span>
          <span><Link to="/register">Lupa kata sandi?</Link></span>
        </div>

        <button className="btn-login">Masuk</button>

        <div className="divider">Atau</div>

        <button className="btn-google">
          <FcGoogle className="google-icon" />
          Masuk dengan Google
        </button>

      </div>
    </div>
  );
}
