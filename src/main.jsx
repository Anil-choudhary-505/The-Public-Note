import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NoteViewer from './NoteViewer.jsx';
import About from "./About.jsx";
import PrivacyPolicy from "./PrivacyPolicy.jsx";
import TermCondition from "./TermCondition.jsx";

createRoot(document.getElementById('root')).render(
<BrowserRouter>
<Routes>
  <Route path="/" element={<App/>} />
  <Route path="/note/:id" element={<NoteViewer/>} />
  <Route path="/about" element={<About/>} />
  <Route path="/Privacy-Policy" element={<PrivacyPolicy/>} />
  <Route path="/Term-Condition" element={<TermCondition/>} />

</Routes>
</BrowserRouter>
)
