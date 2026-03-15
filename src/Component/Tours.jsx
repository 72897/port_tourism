import React from "react";
import Card from "./Card";

const Tours = ({ tours, saved, visited, plan, onSave, onVisited, onHide, onPlan }) => (
  <div className="cards">
    {tours.map((tour) => (
      <Card
        key={tour.id}
        tour={tour}
        isSaved={saved.includes(tour.id)}
        isPlanned={plan[tour.id] > 0}
        isVisited={visited.includes(tour.id)}
        onSave={() => onSave(tour.id)}
        onVisited={() => onVisited(tour.id)}
        onHide={() => onHide(tour.id)}
        onPlan={() => onPlan(tour.id)}
      />
    ))}
  </div>
);

export default Tours;
