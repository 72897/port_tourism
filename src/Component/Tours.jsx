import React from "react";
import Card from "./Card";

const Tours = ({ tours, saved, plan, onSave, onHide, onPlan }) => (
  <div className="cards">
    {tours.map((tour) => (
      <Card
        key={tour.id}
        tour={tour}
        isSaved={saved.includes(tour.id)}
        isPlanned={plan[tour.id] > 0}
        onSave={() => onSave(tour.id)}
        onHide={() => onHide(tour.id)}
        onPlan={() => onPlan(tour.id)}
      />
    ))}
  </div>
);

export default Tours;
