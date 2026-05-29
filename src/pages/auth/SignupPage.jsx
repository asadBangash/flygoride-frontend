import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

export default function SignupPage() {
  const [role, setRole] = useState("rider");

  return (
    <main className="auth-premium-page">
      <section className="auth-premium-card signup-card">
        <Link to="/landing" className="auth-close">×</Link>

        <img
          src="/assets/images/flygoride_logo.png"
          alt="FlyGoRide"
          className="auth-premium-logo"
        />

        <h1>Create Account</h1>
        <p className="auth-subtitle">Join FlyGo today — choose your role</p>

        <div className="role-grid">
          <button
            type="button"
            className={role === "rider" ? "role-card active" : "role-card"}
            onClick={() => setRole("rider")}
          >
            <span>🚗</span>
            <b>Rider</b>
            <small>Book rides easily</small>
          </button>

          <button
            type="button"
            className={role === "driver" ? "role-card active" : "role-card"}
            onClick={() => setRole("driver")}
          >
            <span>🚙</span>
            <b>Driver</b>
            <small>Earn with FlyGo</small>
          </button>
        </div>

        {role === "rider" ? <RiderForm /> : <DriverForm />}

        <div className="auth-divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </section>
    </main>
  );
}

function RiderForm() {
  return (
    <form className="premium-form">
      <Input icon="👤" placeholder="Full Name" />
      <Input icon="✉️" placeholder="Email Address" />
      <Input icon="📞" placeholder="Phone Number" />
      <Input icon="📍" placeholder="City (e.g., Peshawar)" />
      <Input icon="🔒" placeholder="Create Password" type="password" />
      <Input icon="🔒" placeholder="Confirm Password" type="password" />

      <button type="button" className="premium-submit">
        Sign Up as Rider
      </button>
    </form>
  );
}

function DriverForm() {
  return (
    <form className="premium-form">
      <Input icon="👤" placeholder="Full Name" />
      <Input icon="✉️" placeholder="Email Address" />
      <Input icon="📞" placeholder="Mobile (e.g., 3001234567)" />

      <Label text="Country (dial code) *" />
      <Select icon="🌍" options={["Select country", "Pakistan +92", "Qatar +974"]} />

      <Label text="Service area *" />
      <Select icon="📍" options={["Select operating region", "Peshawar", "Islamabad", "Lahore"]} />

      <Label text="Service you'll offer *" />
      <Select icon="🚕" options={["— Choose one service —", "Car", "Bike", "Bus", "Loader", "Courier"]} />
      <Hint text="Only one FlyGoRide service per driver account. Vehicle choices below follow this selection." />

      <Label text="Vehicle category *" />
      <Select icon="🛞" options={["Select a service first", "Mini", "Comfort", "Premium", "Hiace"]} />
      <Hint text="Car, bike, bus, machinery class, etc. — filtered by your selected service." />

      <Label text="Fleet zone type (optional)" />
      <Select icon="🏷️" options={["Skip — or pick closest zone type", "City", "Airport", "Outstation"]} />
      <Hint text="This is the system tariff band, not your make/model. Pick the closest match." />

      <Input icon="📝" placeholder="Full address (min. 15 characters)" />
      <Input icon="#️⃣" placeholder="Postal / ZIP code" />
      <Input icon="🎨" placeholder="Vehicle colour" />
      <Input icon="🚗" placeholder="Make (e.g., Toyota)" />
      <Input icon="🚗" placeholder="Model / year (e.g., Corolla 2020)" />
      <Input icon="🔢" placeholder="Registration number *" />
      <Input icon="🆔" placeholder="CNIC (optional)" />
      <Input icon="👤" placeholder="Father name (optional)" />
      <Input icon="🗺️" placeholder="City" />

      <div className="docs-box">
        <h3>Required documents</h3>
        <p>Clear photos only. JPG/PNG allowed. Max 8 MB each.</p>

        <FileInput label="CNIC front *" />
        <FileInput label="CNIC back *" />
        <FileInput label="Driving licence *" />
        <FileInput label="Vehicle registration *" />
        <FileInput label="Vehicle photo (optional)" />
      </div>

      <Input icon="🔒" placeholder="Create Password" type="password" />
      <Input icon="🔒" placeholder="Confirm Password" type="password" />

      <label className="terms-check">
        <input type="checkbox" />
        I agree to the FlyGoRide Driver Terms & Conditions.
      </label>

      <button type="button" className="premium-submit">
        Complete Application →
      </button>
    </form>
  );
}

function Input({ icon, placeholder, type = "text" }) {
  return (
    <div className="premium-input">
      <span>{icon}</span>
      <input type={type} placeholder={placeholder} />
    </div>
  );
}

function Select({ icon, options }) {
  return (
    <div className="premium-input">
      <span>{icon}</span>
      <select>
        {options.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </div>
  );
}

function Label({ text }) {
  return <label className="premium-label">{text}</label>;
}

function Hint({ text }) {
  return <p className="field-hint">{text}</p>;
}

function FileInput({ label }) {
  return (
    <label className="file-input">
      <span>{label}</span>
      <input type="file" />
    </label>
  );
}