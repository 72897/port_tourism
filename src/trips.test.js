import { expect, test } from "vitest";
import tours from "./data";
import * as trips from "./trips";

const { planSummary, planText, selectTours } = trips;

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
test("a group of five gets 5% off, four people do not", () => {
  const [four, five] = [4, 5].map((people) => planSummary(tours, { 1: people }));
  expect(four.total).toBe(35758 * 4);
  expect(five.lines[0].saving).toBe(Math.round(35758 * 5 * 0.05));
  expect(five.total).toBe(35758 * 5 - five.lines[0].saving);
  expect(planText(five)).toContain("group discount");
});
test("the budget message", () => {
  expect(trips.budgetText(900, 1000)).toBe("\u20b9100 left of your budget");
  expect(trips.budgetText(1500, 1000)).toBe("\u20b9500 over your budget");
  expect(trips.budgetText(1500, 0)).toBe("");
});
test("a plan survives the way through a link", () => {
  const plan = { 1: 2, 3: 6, 4: 0 };
  expect(trips.encodePlan(plan)).toBe("1x2,3x6");
  expect(trips.decodePlan("1x2,3x6", tours)).toEqual({ 1: 2, 3: 6 });
  expect(trips.decodePlan("999x1,1x500,ax2", tours)).toEqual({ 1: 20 });
  expect(trips.decodePlan(null, tours)).toEqual({});
});
