import React from "react";
import "./About.css";
import Footer from "./Footer";
import Navbar from "./Navbar";

function About() {
  return (
    <>
      <Navbar />
      <div className="about-section">
        <h1>About Us</h1>
        <p>
          A quiet space on the internet made just for your thoughts. No
          accounts. No noise. Just you and your words.
        </p>

        <h2>Why This Exists</h2>
        <p>
          The internet is filled with complex tools and unnecessary steps — I
          wanted to create the opposite.
        </p>
        <p>The Public Note was born from a simple idea:</p>
        <p>What if anyone could open a page and start writing… instantly?</p>
        <p>
          I built this project for students, thinkers, overthinkers, creatives,
          and everyday humans who just want to jot down a note, save it, and
          maybe share it — all without creating an account or being tracked.
        </p>
        <p></p>

        <h2>What Makes It Different</h2>
        <ul>
          <li>
            📝 Instant Note-Taking Open the app and start typing — no sign-up,
            no distractions.
          </li>
          <li>
            🔗 Generate Shareable Links Want to share a note with someone? One
            click and it’s done.
          </li>
          <li>
            📢 Perfect for Public Sharing Need to share a message publicly (like
            for a seminar, announcement, or event) — but don’t want to use your
            personal number or identity? Just write and share the URL. Example:
            thepublicnote.vercel.app/note/yournoteid
          </li>
          <li>
            ☁️ Safe Cloud Storage Your notes are saved safely on a secure
            backend. Access from anywhere.
          </li>
          <li>
            🔒 Privacy-First Approach No ads. No tracking. Your data is never
            sold.
          </li>
          <li>
            🆓 100% Free Built for love, not profit. No hidden charges, no
            premium wall.
          </li>
        </ul>

        <h2>What's Coming Next?</h2>
        <ul>
          <li>Ability to edit saved notes</li>
          <li>Login & privacy lock (for those who want more control)</li>
          <li>Dark mode</li>
          <li>Better Mobile UI</li>
        </ul>

        <h2>🧡 A Note from the Creator</h2>
        <p>This space is built with love, and it's shared with love.</p>
      </div>
      <Footer />
    </>
  );
}

export default About;
