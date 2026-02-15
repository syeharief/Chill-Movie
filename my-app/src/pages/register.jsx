import "../assets/Style/register.css";
import logo from "../img/logo/logo.png";
import bg from "../img/bg/bgRegister.png";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div
      className="register-page"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="register-overlay">
        <div className="register-card">

            <div className="register-header">
                  <img src={logo} alt="CHILL Logo" className="register-logo" />
                  <h2 className="register-title">Daftar</h2>
                  <p className="subtitle">Selamat datang!</p>
            </div>


          {/* Username */}
          <div className="input-group">
            <label>Username</label>
            <input type="text" placeholder="Masukkan username" />
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Kata Sandi</label>
            <input type="password" placeholder="Masukkan kata sandi" />
          </div>

          {/* Confirm Password */}
          <div className="input-group">
            <label>Konfirmasi Kata Sandi</label>
            <input type="password" placeholder="Masukkan kata sandi" />
          </div>

          {/* Link login */}
          <div className="login-link">
            Sudah punya akun?{" "}
            <Link to="/login">Masuk</Link>
          </div>

          {/* Button daftar */}
          <button className="btn-daftar">
            Daftar
          </button>

          <div className="divider">Atau</div>

          {/* Google */}
          <button className="btn-google">
            <FcGoogle size={20} />
            Daftar dengan Google
          </button>

        </div>
      </div>
    </div>
  );
}
