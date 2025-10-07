import { useState } from "react";
import Navbar from "./Navbar";
import "./App.css";
import axios from "axios";
import logoImg from "./assets/logo.svg";
import Footer from "./Footer";

  
function App() {
  const [content, setContent] = useState("");
  const [buttonText,setButtonText] = useState("Generate & Copy Link");
  const [isCopied,setIsCopied] = useState(false);

  // const handleSave = async () => {
  //   if (!content.trim()) {
  //     alert("Please enter some note content before saving.");
  //     return;
  //   }

  //   try {
  //     const res = await axios.post("http://localhost:5000/api/save", {
  //       content: content,
  //     });

  //     if (res.status === 200) {
  //       alert("✅ Note saved successfully!");
  //       setContent(""); // clear textarea
  //     }
  //   } catch (error) {
  //     console.error("Error saving note:", error);
  //     alert("❌ Failed to save note. Try again!");
  //   }
  // };

  const handleGenerateLink = async () => {
    if (!content.trim()) {
      alert("Please write something before generating a link.");
      return;
    }

    try {
      // Save note first
      const res = await axios.post("http://localhost:5000/api/save", {
        content: content,
      });

      if (res.status === 200) {
        const noteId = res.data.id;
        const shareableLink = `${window.location.origin}/note/${noteId}`;

        // Copy to clipboard
        await navigator.clipboard.writeText(shareableLink);

        // alert("🔗 Link generated and copied to clipboard:\n" + shareableLink);
        setButtonText("Link generated and copied");
        setIsCopied(true);
        setContent("");

        // setTimeout(() => {
        //   setButtonText("Generate & Copy Link");
        //   setIsCopied(false);
        // }, 5000);
      }
    } catch (error) {
      console.error("Error generating link:", error);
      alert("❌ Something went wrong!");
    }
  };

  return (
    <>-
      <Navbar />

      <h2 className="tagline">Note it. Save it. Share it</h2>
      <div className="text-area">
        <textarea
          placeholder="Start typing your note here...."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
      </div>

      <div className="action-button">
        {/* <button id="save" onClick={handleSave}>
          Save
        </button> */}
        <button id="generate-link" 
        className={isCopied ? "copied" : ""}
        onClick={handleGenerateLink}>
          {buttonText}
        </button>
      </div>

      <section className="message-section">
        <h2 className="message-heading">
          Hey 👋 We’re here to hold your thoughts safely.
        </h2>
        <p className="message-subtext">
          No signups, no stress — just open, note your thoughts, and save.
          Whether it’s an idea, reminder, or something personal — this space is
          yours.
        </p>
      </section>

      <h2 className="feature_heading" id="feature_heading">
        Why You'll Instantly Love This!
      </h2>

      <div className="feature">
        <div class="feature-item">
          <p>Anyware</p>{" "}
          <small>Access your notes from any device, anytime.</small>
        </div>

        <div class="feature-item">
          <p>Shareable</p>{" "}
          <small>Create a unique link for each note to share instantly.</small>
        </div>

        <div class="feature-item">
          <p>Cloud Saving</p>{" "}
          <small>
            Your notes are safely stored in our cloud-based database.
          </small>
        </div>

        <div className="feature-item">
          <p>100% Free</p>
          <small>No charges, no limits — use all features for free.</small>
        </div>

        <div className="feature-item">
          <p>Upcoming Feature</p>
          <small>Login, privacy lock, and edit options coming soon!</small>
        </div>
      </div>

    <Footer/>
    </>
  );
}

export default App;
