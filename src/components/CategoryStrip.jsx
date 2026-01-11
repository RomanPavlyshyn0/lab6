import React from "react";

const CATEGORIES = [
  { id: 1, label: "All accessories" },
  { id: 2, label: "Power & charging" },
  { id: 3, label: "Audio & headphones" },
  { id: 4, label: "Cables & hubs" },
  { id: 5, label: "Desk setup" }
];

export const CategoryStrip = () => {
  return (
    <section className="category-strip" id="catalog">
      <div className="category-strip__inner container">
        <h2 className="category-strip__title">Browse by category</h2>
        <div className="category-strip__chips">
          {CATEGORIES.map((cat, index) => (
            <button
              key={cat.id}
              className={
                "chip" + (index === 0 ? " chip--active" : "")
              }
              type="button"
              disabled={index === 0}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
