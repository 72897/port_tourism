import { expect, test } from "vitest";
import tours from "./data";
import { planSummary, planText, selectTours } from "./trips";

const options = { query: "", sort: "", budget: Infinity, savedOnly: false, saved: [], hidden: [] };
const names = (change) => selectTours(tours, { ...options, ...change }).map((tour) => tour.name);

test("every tour has a number as price and a text about India", () => {
  for (const tour of tours) {
    expect(typeof tour.price).toBe("number");
    expect(tour.info).not.toMatch(/Poland/);
  }
});
test("search, budget, saved and hidden tours", () => {
  expect(names({ query: "taj mahal" })).toEqual(["Agra"]);
  expect(names({ budget: 30000 })).toEqual(["Goa"]);
  expect(names({ savedOnly: true, saved: [1, 2], hidden: [2] })).toEqual(["Agra"]);
});
test("sorting does not change the original list", () => {
  const before = tours.map((tour) => tour.name);
  expect(names({ sort: "low" })[0]).toBe("Goa");
  expect(names({ sort: "high" })[0]).toBe("Jaipur");
  expect(tours.map((tour) => tour.name)).toEqual(before);
});
test("the plan adds up", () => {
  const plan = planSummary(tours, { 1: 2, 3: 1, 4: 0 });
  expect(plan.total).toBe(35758 * 2 + 29695);
  expect(planText(plan)).toContain("Agra: 2 x \u20b935,758 = \u20b971,516");
});
