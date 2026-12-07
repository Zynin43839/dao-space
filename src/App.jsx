import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Terminal from "./pages/Terminal";

/**
 * One page per thing.
 *
 * The RAG-Diary case study used to live here as a second full version of the story. It
 * now lives on the project page in the project portfolio, which is the single place that
 * holds the origin, the walkthrough, the film, the numbers and the limits. This site
 * links to it, and the old route is removed rather than kept as a stub: two addresses
 * for one story is exactly how the numbers drifted apart last time.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home lang="en" />} />
      <Route path="/th" element={<Home lang="th" />} />
      <Route path="/terminal" element={<Terminal />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
