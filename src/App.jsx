// src/App.jsx
import "./styles/App.css";
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import SchoolGalleryPage from "./pages/SchoolGalleryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/galeri/:slug" element={<SchoolGalleryPage />} />
    </Routes>
  );
}

export default App;