import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HighlightGrid } from "./components/HighlightGrid";
import { CategoryStrip } from "./components/CategoryStrip";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="app-root">
      <Header />
      <main className="page">
        <Hero />
        <CategoryStrip />
        <HighlightGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;
