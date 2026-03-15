import React, { useState } from "react";
import { formatPrice } from "../trips";

const SHORT = 200;

function Card({ tour, isSaved, isVisited, isPlanned, onSave, onVisited, onHide, onPlan }) {
  const [open, setOpen] = useState(false);
  const { name, image, price } = tour;
  const info = tour.info.trim();
  const isLong = info.length > SHORT;

  return (
    <article className="card">
      <img src={image} alt={name} className="image" loading="lazy" />
      <div className="tour-info">
        <p className="tour-price">{formatPrice(price)} per person</p>
        <h2 className="tour-name">{name}</h2>
        <p className="description">
          {open || !isLong ? info : `${info.slice(0, SHORT)}...`}{" "}
          {isLong && (
            <button className="read-more" onClick={() => setOpen(!open)} aria-expanded={open}>
              {open ? "show less" : "read more"}
            </button>
          )}
        </p>
      </div>
      <div className="actions">
        <button className="btn" onClick={onSave} aria-pressed={isSaved}>{isSaved ? "In wishlist" : "Add to wishlist"}</button>
        <button className="btn" onClick={onVisited} aria-pressed={isVisited}>{isVisited ? "Visited \u2713" : "I have been here"}</button>
        <button className="btn" onClick={onPlan} disabled={isPlanned}>{isPlanned ? "In your plan" : "Plan this trip"}</button>
        <button className="btnRed" onClick={onHide}>Not Interested</button>
      </div>
    </article>
  );
}

export default Card;
