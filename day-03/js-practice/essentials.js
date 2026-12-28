/**
 * Day 03 Modern JavaScript Essentials:
 * destructuring, spread/rest, optional chaining, nullish coalescing,
 * array higher-order methods, Map/Set, and template literals.
 */

export function buildUserBadge(user) {
  if (!user || typeof user !== "object") {
    throw new TypeError("user must be an object");
  }

  const {
    name = "Anonymous",
    role = "Intern",
    profile: { handle = "n/a", active = false } = {},
  } = user;

  const statusLabel = active ? "Active" : "Inactive";
  return `${name.trim()} (@${handle}) - ${role} [${statusLabel}]`;
}

export function resolvePort(config) {
  // Use ?? rather than || so explicit 0 is preserved instead of falling back to 3000.
  const port = config?.server?.port ?? 3000;
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError("port must be an integer between 0 and 65535");
  }
  return port;
}

export function updateSettings(baseSettings, overrides = {}) {
  return {
    ...baseSettings,
    ...overrides,
    flags: {
      ...(baseSettings?.flags ?? {}),
      ...(overrides?.flags ?? {}),
    },
  };
}

export function summarizeOrders(orders) {
  if (!Array.isArray(orders)) {
    throw new TypeError("orders must be an array");
  }

  const completed = orders.filter((order) => order.status === "completed");
  const totalRevenue = completed.reduce((sum, order) => sum + order.amount, 0);
  const uniqueCustomers = [...new Set(completed.map((order) => order.customerId))];

  return {
    completedCount: completed.length,
    totalRevenue: Number(totalRevenue.toFixed(2)),
    uniqueCustomers,
    hasHighValueOrder: completed.some((order) => order.amount >= 500),
  };
}

export function groupWordLengths(words) {
  const grouped = new Map();
  for (const rawWord of words) {
    const word = String(rawWord).trim();
    if (!word) continue;
    const len = word.length;
    const bucket = grouped.get(len) ?? [];
    grouped.set(len, [...bucket, word]);
  }
  return Object.fromEntries(grouped);
}
