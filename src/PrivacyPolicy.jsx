import React from "react";
import "./PrivacyPolicy.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <div className="Privacy-Policy">
        <h1>Privacy Policy</h1>
        <h5>Last updated: [29 July 2025]</h5>

        <p>Welcome to The Public Note.</p>
        <p>
          Your privacy is important to us, and we are committed to protecting the
          personal information you share with us.
        </p>

        <h2>1. What We Collect</h2>
        <ul>
          <li>The notes you write and save.</li>
          <li>
            Basic technical information (like your browser type, IP address,
            etc. — if needed for diagnostics).
          </li>
        </ul>

        <h2>2. How We Use Your Data</h2>
        <ul>
          <li>To save your notes and generate shareable links.</li>
          <li>
            To improve performance and fix bugs (using anonymous technical data
            only).
          </li>
        </ul>

        <h2>3. Data Sharing</h2>
        <p>
          We do not sell, trade, or share your data with any third-party
          service. Your content is stored securely and only you or someone with
          the shared link can access it.
        </p>

        <h2>4. Cookies</h2>
        <p>
          Currently, we do not use cookies for tracking. If that changes in the
          future, this policy will be updated.
        </p>

        <h2>6. Policy Updates</h2>
        <p>
          We may update this Privacy Policy occasionally. We'll make sure to
          keep the updates clear and transparent.
        </p>

        <h2>7. Contact</h2>
        <p>
          If you have questions about this Privacy Policy, feel free to contact
          us.
        </p>
      </div>

      <Footer />
    </>
  );
}

export default PrivacyPolicy;
