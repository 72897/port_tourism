import React, { useState } from "react";
import { budgetText, formatPrice, planText } from "../trips";

const Plan = ({ summary, link, budget, onBudget, onChange, onClear }) => {
  const [message, setMessage] = useState("");
  if (summary.lines.length === 0) return null;

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copied");
    } catch {
      setMessage("Your browser did not allow copying");
    }
  }

  return (
    <section className="plan" aria-labelledby="plan-title">
      <h2 id="plan-title">My trip plan</h2>
      {summary.lines.map((line) => (
        <div className="plan-line" key={line.id}>
          <span>{line.name}</span>
          <span className="people">
            <button aria-label={`Fewer travellers for ${line.name}`} onClick={() => onChange(line.id, line.people - 1)}>
              -
            </button>
            {line.people} {line.people === 1 ? "traveller" : "travellers"}
            <button
              aria-label={`More travellers for ${line.name}`}
              disabled={line.people >= 20}
              onClick={() => onChange(line.id, line.people + 1)}
            >
              +
            </button>
          </span>
          <span>
            {formatPrice(line.cost)}
            {line.saving > 0 && <small> (group discount {formatPrice(line.saving)})</small>}
          </span>
        </div>
      ))}
      <p className="plan-total">Total: {formatPrice(summary.total)}</p>
      <p>
        <label>
          Budget for everybody{" "}
          <input type="number" min="0" step="1000" value={budget || ""} onChange={(event) => onBudget(Math.max(0, Number(event.target.value)))} />
        </label>{" "}
        <strong role="status">{budgetText(summary.total, budget)}</strong>
      </p>
      <button className="btn" onClick={() => copy(planText(summary))}>Copy plan</button>{" "}
      <button className="btn" onClick={() => copy(link)}>Copy link</button>{" "}
      <button className="btnRed" onClick={onClear}>Empty plan</button> <span role="status">{message}</span>
    </section>
  );
};

export default Plan;
