import { useState } from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

const features = [
    ["⚡", "Quick Booking", "Book your ride in seconds with a simple and smooth flow."],
    ["📍", "Live Tracking", "Track your driver in real-time with accurate GPS updates."],
    ["🛡️", "Safe Rides", "Verified drivers, emergency support, and secure journeys."],
    ["💳", "Easy Payments", "Pay with cash, wallet, or digital payment methods."],
];

const steps = [
    ["01", "Choose Location", "Enter pickup and drop-off location."],
    ["02", "Select Vehicle", "Choose Mini, Comfort, Premium, or other ride type."],
    ["03", "Confirm Ride", "View fare estimate and confirm your ride."],
    ["04", "Track Driver", "Follow your driver live until arrival."],
];

export default function LandingPage() {
    const [chatOpen, setChatOpen] = useState(false);

    return (
        <main className="fg-page">
            <nav className="fg-nav">
                <Link to="/landing" className="fg-logo">
                    <img src="/assets/images/flygoride_logo.png" alt="FlyGoRide" />
                </Link>

                <div className="fg-links">
                    <a href="#home">Home</a>
                    <a href="#features">Services</a>
                    <a href="#how">How It Works</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="fg-actions">
                    <Link to="/passenger" className="fg-book">Book a Ride</Link>
                    <Link to="/login" className="fg-login">Login</Link>
                </div>
            </nav>

            <section className="fg-hero" id="home">
                <div className="hero-map-bg"></div>

                <div className="fg-hero-content">
                    <div className="fg-badge"><span /> Peshawar's #1 Cab Service</div>

                    <h1 className="hero-title">
                        <span>Book Your Ride</span>
                        <span>With</span>
                        <strong>FlyGoRide</strong>
                        <span>Anytime, Anywhere!</span>
                    </h1>

                    <p>
                        Reliable, safe, and affordable cab service in Peshawar. Book in seconds,
                        track your driver live, and pay your way.
                    </p>

                    <div className="fg-hero-buttons">
                        <Link to="/passenger" className="fg-primary">Book a Ride ➜</Link>
                        <a href="#how" className="fg-outline">▶ How It Works</a>
                    </div>

                    <div className="fg-stats modern-stats">
                        <div><span>👥</span><h3>5K+</h3><p>Happy Riders</p></div>
                        <div><span>🚕</span><h3>200+</h3><p>Active Drivers</p></div>
                        <div><span>🎧</span><h3>24/7</h3><p>Customer Support</p></div>
                    </div>
                </div>

                <div className="fg-phone-area">
                    <div className="orbit-card orbit-one">📍 <b>Live Tracking</b><small>Real-time GPS updates</small></div>
                    <div className="orbit-card orbit-two">🛡️ <b>Safe & Secure</b><small>Verified drivers</small></div>
                    <div className="orbit-card orbit-three">💳 <b>Easy Payment</b><small>Cash, Wallet, Card</small></div>

                    <div className="phone hero-phone">
                        <div className="phone-inner">
                            <div className="phone-head">
                                <img src="/assets/images/flygoride_logo.png" alt="Logo" />
                                <div>F</div>
                            </div>

                            <small>Welcome back,</small>
                            <h4>Farhan 👋</h4>

                            <div className="search-box">🔍 Where are you going?</div>

                            <div className="place-card">
                                <b><span className="green-dot" /> University Road</b>
                                <small>Peshawar, KPK</small>
                            </div>

                            <div className="place-card">
                                <b><span className="red-dot" /> Hayatabad Phase 5</b>
                                <small>Peshawar, KPK</small>
                            </div>

                            <div className="vehicle-list">
                                <div>🚗<b>Mini</b><span>Rs 200</span></div>
                                <div className="active">🚕<b>Comfort</b><span>Rs 350</span></div>
                                <div>✨<b>Premium</b><span>Rs 550</span></div>
                            </div>

                            <button>Confirm Ride</button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="fg-section" id="features">
                <div className="section-title">
                    <span>Services</span>
                    <h2>Everything You Need For A Better Ride</h2>
                    <p>Fast booking, live tracking, verified drivers, and simple payments.</p>
                </div>

                <div className="feature-grid">
                    {features.map(([icon, title, text]) => (
                        <div className="feature-card" key={title}>
                            <div>{icon}</div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="fg-section fg-light" id="how">
                <div className="section-title">
                    <span>Process</span>
                    <h2>How FlyGoRide Works</h2>
                    <p>A simple step-by-step ride booking experience.</p>
                </div>

                <div className="steps-grid">
                    {steps.map(([no, title, text]) => (
                        <div className="step-card" key={title}>
                            <strong>{no}</strong>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="fg-section why-section" id="about">
                <div className="why-visual">
                    <div className="mini-dashboard">
                        <h3>Why FlyGoRide?</h3>
                        <div><b>99.9%</b><span>Safety Rate</span></div>
                        <div><b>4.9</b><span>User Rating</span></div>
                        <div><b>24/7</b><span>Support</span></div>
                    </div>
                </div>

                <div className="why-content">
                    <span>About Us</span>
                    <h2>Safe, Reliable, And Designed For Local Riders</h2>
                    <p>
                        FlyGoRide is built to make city travel easier with verified drivers,
                        live tracking, transparent fares, and simple ride management.
                    </p>

                    <div className="why-list">
                        <div> Verified drivers and vehicles</div>
                        <div> Real-time ride tracking</div>
                        <div> Easy passenger, driver, and admin dashboards</div>
                    </div>
                </div>
            </section>

            <section className="download-section">
                <div className="download-content">
                    <div className="download-copy">
                        <span className="download-tag">Mobile App</span>
                        <h2>Download The <span>FlyGoRide</span> App</h2>
                        <p>
                            Book rides, track trips, manage your wallet, and get support from one
                            modern mobile app.
                        </p>

                        <div className="store-buttons">
                            <button>
                                <span className="play-icon">▶</span>
                                <div><small>GET IT ON</small><b>Google Play</b></div>
                            </button>

                            <button>
                                <span className="apple-icon"></span>
                                <div><small>Download on the</small><b>App Store</b></div>
                            </button>
                        </div>
                    </div>

                    <div className="app-phone">
                        <div className="app-phone-screen">
                            <img src="/assets/images/flygoride_logo.png" alt="FlyGoRide" />
                            <h3>FlyGoRide</h3>
                            <p>Smart Rides, Anytime</p>

                            <div className="app-icons">
                                <span>🚗</span>
                                <span>📍</span>
                                <span>💳</span>
                            </div>
                        </div>
                    </div>

                    <div className="download-features">
                        <div>⚡ <b>Quick Booking</b><small>Book rides in seconds</small></div>
                        <div>📍 <b>Live Tracking</b><small>Track your driver live</small></div>
                        <div>🚗 <b>Multiple Options</b><small>Choose from many vehicles</small></div>
                        <div>💳 <b>Secure Payments</b><small>Multiple safe payment methods</small></div>
                    </div>
                </div>
            </section>

            <section className="fg-section contact-section" id="contact">
                <div>
                    <span>Contact</span>
                    <h2>Need Help?</h2>
                    <p>Contact our support team for ride issues, driver help, or general questions.</p>

                    <div className="contact-cards">
                        <div>📞 +92 300 0000000</div>
                        <div>📧 support@flygoride.com</div>
                        <div>📍 Peshawar, Pakistan</div>
                    </div>
                </div>

                <form className="contact-form">
                    <input placeholder="Your name" />
                    <input placeholder="Email address" />
                    <textarea placeholder="Your message" />
                    <button type="button">Send Message</button>
                </form>
            </section>

            <footer className="fg-footer">
                <div className="footer-container">
                    <div className="footer-brand">
                        <img src="/assets/images/flygoride_logo.png" alt="FlyGoRide" />
                        <p>
                            Pakistan's trusted ride-hailing & transport platform. Safe,
                            reliable rides 24/7.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <a href="#home">Home</a>
                        <a href="#about">About Us</a>
                        <a href="#features">Services</a>
                        <a href="#how">How It Works</a>
                        <Link to="/passenger">Book a Ride</Link>
                        <a>FAQs</a>
                    </div>

                    <div className="footer-col">
                        <h4>Support</h4>
                        <a href="#contact">Contact Us</a>
                        <a>Complaints</a>
                        <a>Privacy Policy</a>
                        <a>Terms</a>
                        <a>Blog</a>
                    </div>

                    <div className="footer-col">
                        <h4>Join Us</h4>
                        <Link to="/signup">Driver Registration</Link>
                        <a>Driver Requirements</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    © 2026 FlyGoRide. All rights reserved.
                </div>
            </footer>

            <button className="chat-btn" onClick={() => setChatOpen(!chatOpen)}>
                💬
            </button>

            {chatOpen && (
                <div className="chat-box">
                    <div className="chat-header">
                        <b>FlyGoRide Support</b>
                        <button onClick={() => setChatOpen(false)}>×</button>
                    </div>
                    <div className="chat-body">
                        <p className="bot">Hi! How can we help you today?</p>
                        <p className="user">I want to book a ride.</p>
                    </div>
                    <div className="chat-input">
                        <input placeholder="Type your message..." />
                        <button>➤</button>
                    </div>
                </div>
            )}
        </main>
    );
}