const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
export const formatPrice = (amount) => rupees.format(amount);

export function selectTours(tours, { query, sort, budget, savedOnly, saved, hidden }) {
  const text = query.trim().toLowerCase();
  const list = tours.filter(
    (tour) =>
      !hidden.includes(tour.id) &&
      (!savedOnly || saved.includes(tour.id)) &&
      tour.price <= budget &&
      `${tour.name} ${tour.info}`.toLowerCase().includes(text)
  );
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

export const GROUP = { size: 5, discount: 0.05 };

/** plan is { [tourId]: number of travellers } */
export function planSummary(tours, plan) {
  const lines = tours
    .filter((tour) => plan[tour.id] > 0)
    .map((tour) => {
      const people = plan[tour.id];
      const saving = people >= GROUP.size ? Math.round(tour.price * people * GROUP.discount) : 0;
      return { ...tour, people, saving, cost: tour.price * people - saving };
    });
  return { lines, total: lines.reduce((sum, line) => sum + line.cost, 0) };
}

export function planText({ lines, total }) {
  return [
    "My trip plan",
    ...lines.map((line) => `${line.name}: ${line.people} x ${formatPrice(line.price)}${line.saving ? ` - ${formatPrice(line.saving)} group discount` : ""} = ${formatPrice(line.cost)}`),
    `Total: ${formatPrice(total)}`,
  ].join("\n");
}

export function budgetText(total, budget) {
  if (!(budget > 0)) return "";
  if (total > budget) return `${formatPrice(total - budget)} over your budget`;
  return `${formatPrice(budget - total)} left of your budget`;
}

/** { 1: 2, 3: 1 } <-> "1x2,3x1" */
export const encodePlan = (plan) =>
  Object.entries(plan).filter(([, people]) => people > 0).map(([id, people]) => `${id}x${people}`).join(",");

export function decodePlan(text, tours) {
  const plan = {};
  for (const [, id, people] of (text ?? "").matchAll(/(?:^|,)(\d+)x(\d+)(?=,|$)/g)) {
    if (tours.some((tour) => tour.id === Number(id))) plan[id] = Math.min(20, Number(people));
  }
  return plan;
}
