import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./NoteViewer.css";

function NoteViewer() {
  const { id } = useParams();
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/note/${id}`);
        setNote(res.data.note);
      } catch (err) {
        setError("Note not found or error occurred.");
      }
    };

    fetchNote();
  }, [id]);

  return (
    <>
      <Navbar />
      <h2>📄 Your Note:</h2>
      <div className={`Note-Viewer${error ? " not-found-container" : ""}`}>
        {error ? <p style={{ color: "red" }}>{error}</p> : <p>{note}</p>}
      </div>

      <Footer />
    </>
  );
}

export default NoteViewer;
