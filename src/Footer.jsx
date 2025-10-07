import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-1">
          <p>The Public Note</p>

          <p>Made by Anil</p>
        </div>
        <div className="footer-2">
          Quick Links
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/">Contact</a>
        </div>
        <div className="footer-2">
          Legal
          <a href="/Privacy-Policy">Privacy Policy</a>
          <a href="/Term-Condition">Term and Conditions</a>
        </div>
        <div className="footer-2">
          GET IN TOUCH
          <a href="https://github.com/Anil-choudhary-505" target="blank">
            Github
          </a>
          <a href="https://x.com/Anil_505" target="blank">Twitter</a>
          <a
            href="https://www.linkedin.com/in/anil-choudhary-3312432a5/"
            target="blank"
          >
            Linkedin
          </a>
        </div>
      </footer>
      <p className="copyright">© 2025 The Public Note.</p>
    </>
  );
}
export default Footer;
