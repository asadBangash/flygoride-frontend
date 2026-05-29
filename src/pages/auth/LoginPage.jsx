import { Link } from "react-router-dom";
import "./Auth.css";

export default function LoginPage() {
  return (
    <main className="auth-premium-page">
      <section className="auth-premium-card login-card">
        <Link to="/landing" className="auth-close">×</Link>

        <img
          src="/assets/images/flygoride_logo.png"
          alt="FlyGoRide"
          className="auth-premium-logo"
        />

        <h1>Welcome Back!</h1>
        <p className="auth-subtitle">Sign in to your FlyGoRide account</p>

        <form className="premium-form">
          <div className="premium-input">
            <span>✉️</span>
            <input type="email" placeholder="Email Address" />
          </div>

          <div className="premium-input">
            <span>🔒</span>
            <input type="password" placeholder="Password" />
          </div>

          <div className="login-row">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a>Forgot password?</a>
          </div>

          <button type="button" className="premium-submit">
            Sign In
          </button>
        </form>

        <div className="auth-divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>

        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </section>
    </main>
  );
}