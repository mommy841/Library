import React from 'react';
import { Link } from 'react-router-dom';
import "./Homepage.css";

const Hero = () => {
    return (
        <div>
            <main>
        <section className="Hero">
          <h1>Get to read our collection of books!</h1>
          <p>
            Discover a world of imagination and knowledge with our carefully curated selection of books. 
            Whether you're looking for inspiring fiction, insightful nonfiction, 
            or timeless classics, we have something for every reader.
          </p>
          <div className="Shopping">
              <Link to="/shopping" className="nav-link-shopping">Shopping</Link>
          </div>
        </section>
      </main>
      <footer className="Footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>About</h3>
            <p>We provide a curated collection of books across genres to inspire every reader's journey.</p>
          </div>
    
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: contact@yourbookstore.com</p>
            <p>Phone: (123) 456-7890</p>
          </div>

           <div className="footer-section">
            <h3>Socials</h3>
            <ul>
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>    
                <p className="footer-copy">&copy; 2025 Your Bookstore Name. All rights reserved.</p>
                </footer>
        </div>
    );
};


export default Hero;
