import { test } from "node:test";
import assert from "node:assert/strict";
import {
  orderTotal, revenueByCustomer, topCustomers, findOrderWithSku, hasInvalidLines, groupByStatus,
  type Order,
} from "./03-orders-report.ts";

const orders: readonly Order[] = Object.freeze([
  { id: "o1", customerId: "c1", status: "paid", createdAt: "2026-12-01",
    lines: [{ sku: "A", qty: 2, unitPriceCents: 1000 }, { sku: "B", qty: 1, unitPriceCents: 500 }] },
  { id: "o2", customerId: "c2", status: "shipped", createdAt: "2026-12-02",
    lines: [{ sku: "C", qty: 3, unitPriceCents: 900 }] },
  { id: "o3", customerId: "c1", status: "cancelled", createdAt: "2026-12-03",
    lines: [{ sku: "A", qty: 10, unitPriceCents: 1000 }] },
  { id: "o4", customerId: "c3", status: "pending", createdAt: "2026-12-04",
    lines: [{ sku: "B", qty: 1, unitPriceCents: 500 }] },
  { id: "o5", customerId: "c10", status: "paid", createdAt: "2026-12-05",
    lines: [{ sku: "D", qty: 1, unitPriceCents: 2700 }] },
  { id: "o6", customerId: "c3", status: "cancelled", createdAt: "2026-12-06",
    lines: [{ sku: "E", qty: 0, unitPriceCents: 100 }] },
]);

test("orderTotal", () => {
  assert.equal(orderTotal(orders[0]!), 2500);
  assert.equal(orderTotal({ ...orders[0]!, lines: [] }), 0);
});

test("revenueByCustomer counts only paid and shipped", () => {
  assert.deepEqual(revenueByCustomer(orders), { c1: 2500, c2: 2700, c10: 2700 });
  assert.deepEqual(revenueByCustomer([]), {});
});

test("topCustomers sorts by revenue desc, then id asc, without mutating", () => {
  assert.deepEqual(topCustomers(orders, 2), [["c10", 2700], ["c2", 2700]]);
  assert.deepEqual(topCustomers(orders, 10).length, 3);
  assert.deepEqual(topCustomers([], 3), []);
});

test("findOrderWithSku", () => {
  assert.equal(findOrderWithSku(orders, "A")?.id, "o1");
  assert.equal(findOrderWithSku(orders, "Z"), undefined);
});

test("hasInvalidLines ignores cancelled orders", () => {
  assert.equal(hasInvalidLines(orders), false);
  const bad: Order = { ...orders[0]!, id: "x", lines: [{ sku: "A", qty: -1, unitPriceCents: 1 }] };
  assert.equal(hasInvalidLines([...orders, bad]), true);
});

test("groupByStatus has every key", () => {
  const g = groupByStatus(orders);
  assert.deepEqual(Object.keys(g).sort(), ["cancelled", "paid", "pending", "shipped"]);
  assert.deepEqual(g.paid.map((o) => o.id), ["o1", "o5"]);
  assert.deepEqual(groupByStatus([]).shipped, []);
});
