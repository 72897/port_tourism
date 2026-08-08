import React from "react";
import { formatPrice } from "../trips";

const Filters = ({ filters, highest, savedCount, onChange }) => (
  <div className="filters">
    <input
      type="search"
      aria-label="Search tours"
      placeholder="Search a place, food or festival"
      value={filters.query}
      onChange={(event) => onChange({ query: event.target.value })}
    />
    <select aria-label="Sort tours" value={filters.sort} onChange={(event) => onChange({ sort: event.target.value })}>
      <option value="">Our order</option>
      <option value="low">Cheapest first</option>
      <option value="high">Costliest first</option>
      <option value="name">Name</option>
    </select>
    <label>
      Budget per person: {formatPrice(filters.budget)}
      <input
        type="range"
        min="0"
        max={highest}
        step="1"
        value={filters.budget}
        onChange={(event) => onChange({ budget: Number(event.target.value) })}
      />
    </label>
    <label>
      <input
        type="checkbox"
        checked={filters.savedOnly}
        onChange={(event) => onChange({ savedOnly: event.target.checked })}
      />{" "}
      Only my wishlist ({savedCount})
    </label>
  </div>
);

export default Filters;
