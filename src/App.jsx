import React, { useMemo, useState } from "react";
import data from "./data.js";
import Filters from "./Component/Filters";
import Plan from "./Component/Plan";
import Tours from "./Component/Tours";
import { planSummary, selectTours } from "./trips";
import useStored from "./useStored";

const highest = Math.max(...data.map((tour) => tour.price));

const App = () => {
  const [saved, setSaved] = useStored("savedTours", []);
  const [hidden, setHidden] = useStored("hiddenTours", []);
  const [plan, setPlan] = useStored("tripPlan", {});
  const [budget, setBudget] = useStored("tripBudget", 0);
  const [filters, setFilters] = useState({ query: "", sort: "", budget: highest, savedOnly: false });

  const tours = useMemo(() => selectTours(data, { ...filters, saved, hidden }), [filters, saved, hidden]);
  const toggleSaved = (id) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((tourId) => tourId !== id) : [...prev, id]));

  return (
    <main className="container">
      <h1 className="title">Tour With Kunal</h1>
      <Filters
        filters={filters}
        highest={highest}
        savedCount={saved.length}
        onChange={(change) => setFilters((prev) => ({ ...prev, ...change }))}
      />
      <Plan summary={planSummary(data, plan)} budget={budget} onBudget={setBudget} onClear={() => setPlan({})} onChange={(id, people) => setPlan((prev) => ({ ...prev, [id]: people }))} />

      {tours.length === 0 && <p className="empty">No tours to show</p>}
      <Tours
        tours={tours}
        saved={saved}
        plan={plan}
        onSave={toggleSaved}
        onHide={(id) => setHidden((prev) => [...prev, id])}
        onPlan={(id) => setPlan((prev) => ({ ...prev, [id]: 1 }))}
      />
      {hidden.length > 0 && (
        <button className="btn" onClick={() => setHidden([])}>
          Bring back {hidden.length} hidden {hidden.length === 1 ? "tour" : "tours"}
        </button>
      )}
    </main>
  );
};
export default App;
