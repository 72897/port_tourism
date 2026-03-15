import React, { useEffect, useMemo, useState } from "react";
import data from "./data.js";
import Filters from "./Component/Filters";
import Plan from "./Component/Plan";
import Tours from "./Component/Tours";
import { decodePlan, encodePlan, planSummary, selectTours } from "./trips";
import useStored from "./useStored";

const highest = Math.max(...data.map((tour) => tour.price));

const App = () => {
  const [saved, setSaved] = useStored("savedTours", []);
  const [hidden, setHidden] = useStored("hiddenTours", []);
  const [visited, setVisited] = useStored("visitedTours", []);
  const [plan, setPlan] = useStored("tripPlan", {});
  const [budget, setBudget] = useStored("tripBudget", 0);
  const [shared, setShared] = useState(() => decodePlan(new URLSearchParams(window.location.search).get("plan"), data));

  useEffect(() => window.history.replaceState(null, "", window.location.pathname), []);

  const [filters, setFilters] = useState({ query: "", sort: "", budget: highest, savedOnly: false });

  const tours = useMemo(() => selectTours(data, { ...filters, saved, hidden }), [filters, saved, hidden]);
  const toggle = (id) => (prev) => (prev.includes(id) ? prev.filter((tourId) => tourId !== id) : [...prev, id]);

  return (
    <main className="container">
      <h1 className="title">Tour With Kunal</h1>
      {visited.length > 0 && <p className="empty">You have been to {visited.length} of {data.length} places</p>}
      <Filters
        filters={filters}
        highest={highest}
        savedCount={saved.length}
        onChange={(change) => setFilters((prev) => ({ ...prev, ...change }))}
      />
      {Object.keys(shared).length > 0 && (
        <section className="plan" aria-label="Shared plan">
          <p>Somebody shared a plan with you: {planSummary(data, shared).lines.map((line) => `${line.name} (${line.people})`).join(", ")}</p>
          <button className="btn" onClick={() => { setPlan(shared); setShared({}); }}>Use this plan</button>{" "}
          <button className="btn" onClick={() => setShared({})}>Keep mine</button>
        </section>
      )}
      <Plan link={`${window.location.origin}${window.location.pathname}?plan=${encodePlan(plan)}`} summary={planSummary(data, plan)} budget={budget} onBudget={setBudget} onClear={() => setPlan({})} onChange={(id, people) => setPlan((prev) => ({ ...prev, [id]: people }))} />

      {tours.length === 0 && <p className="empty">No tours to show</p>}
      <Tours
        tours={tours}
        saved={saved}
        plan={plan}
        visited={visited}
        onSave={(id) => setSaved(toggle(id))}
        onVisited={(id) => setVisited(toggle(id))}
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
