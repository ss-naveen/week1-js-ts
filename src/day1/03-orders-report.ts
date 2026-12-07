// Exercise 3: Array pipelines (map / filter / reduce / find / some / toSorted).
//
// Swift has the same tools (map, filter, reduce, first(where:), contains(where:)).
// The traps in JS: `sort()` MUTATES and sorts as strings by default,
// and `reduce` without an initial value throws on an empty array.
//
// Rules: no `for` or `while` loops, no mutation of `orders`. Run: npm run day1

export type OrderStatus = "pending" | "paid" | "shipped" | "cancelled";

export interface OrderLine {
  sku: string;
  qty: number;
  unitPriceCents: number;
}

export interface Order {
  id: string;
  customerId: string;
  status: OrderStatus;
  lines: OrderLine[];
  createdAt: string; // ISO date
}

/** Total in cents for one order (sum of qty * unitPriceCents). */
export function orderTotal(order: Order): number {
  throw new Error("TODO");
}

/** Revenue per customer, counting only "paid" and "shipped" orders.
 *  Returns e.g. { c1: 4500, c2: 1200 }. Customers with no counted orders are left out. */
export function revenueByCustomer(orders: readonly Order[]): Record<string, number> {
  throw new Error("TODO");
}

/** The top `n` customers by revenue, highest first, as [customerId, cents] pairs.
 *  Ties: sort by customerId ascending. Must not mutate anything. */
export function topCustomers(orders: readonly Order[], n: number): Array<[string, number]> {
  throw new Error("TODO");
}

/** The first order (in array order) that contains `sku`, or undefined. */
export function findOrderWithSku(orders: readonly Order[], sku: string): Order | undefined {
  throw new Error("TODO");
}

/** True if any non-cancelled order has a line with qty <= 0 (bad data check). */
export function hasInvalidLines(orders: readonly Order[]): boolean {
  throw new Error("TODO");
}

/** Orders grouped by status. Every status key must be present, even if empty. */
export function groupByStatus(orders: readonly Order[]): Record<OrderStatus, Order[]> {
  throw new Error("TODO");
}
