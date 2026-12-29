import assert from "node:assert/strict";
import test from "node:test";

import {
  InMemoryOrderStore,
  OrderCalculator,
  OrderFormatter,
  OrderNotifier,
  PercentageDiscount,
  Rectangle,
  Square,
  ThresholdFlatDiscount,
  totalArea,
} from "./solid_patterns.js";
import type { LineItem, MessageChannel, ReadableStore } from "./solid_patterns.js";
import { containsDuplicate } from "./warmup_contains_duplicate.js";

test("SRP & OCP: OrderCalculator applies interchangeable DiscountStrategy implementations", () => {
  const items: LineItem[] = [
    { sku: "kit-1", unitPrice: 50, quantity: 2 },
    { sku: "kit-2", unitPrice: 25, quantity: 1 },
  ];
  const calculator = new OrderCalculator();
  const formatter = new OrderFormatter();

  assert.equal(calculator.calculateTotal(items), 125);

  const percentRule = new PercentageDiscount(20);
  const percentTotal = calculator.calculateTotal(items, percentRule);
  assert.equal(percentTotal, 100);
  assert.equal(
    formatter.formatSummary("ORD-1", percentTotal, percentRule.label),
    "Order ORD-1: $100.00 (discount: 20% off)"
  );

  const flatRule = new ThresholdFlatDiscount(100, 15);
  assert.equal(calculator.calculateTotal(items, flatRule), 110);
  assert.throws(() => new PercentageDiscount(120), RangeError);
});

test("LSP: Rectangle and Square substitute cleanly as Shape", () => {
  const shapes = [new Rectangle(4, 5), new Square(3)];
  assert.equal(totalArea(shapes), 29);
  assert.throws(() => new Square(0), RangeError);
});

test("ISP & DIP: segregated store interfaces and injected MessageChannel", () => {
  const store = new InMemoryOrderStore<string>();
  store.save("ORD-1", "confirmed");

  const readOnlyView: ReadableStore<string> = store;
  assert.equal(readOnlyView.getById("ORD-1"), "confirmed");
  assert.deepEqual(readOnlyView.listAll(), ["confirmed"]);

  const sent: Array<{ recipient: string; body: string }> = [];
  const mockChannel: MessageChannel = {
    send(recipient, body) {
      sent.push({ recipient, body });
    },
  };

  const notifier = new OrderNotifier(mockChannel);
  notifier.notifyConfirmation("vedant@example.com", "Order ORD-1 ready");
  assert.deepEqual(sent, [
    { recipient: "vedant@example.com", body: "Order ORD-1 ready" },
  ]);
});

test("containsDuplicate detects duplicates, distinct arrays, negatives, and empty arrays", () => {
  assert.equal(containsDuplicate([1, 2, 3, 1]), true);
  assert.equal(containsDuplicate([1, 2, 3, 4]), false);
  assert.equal(containsDuplicate([-5, 0, 5, -5]), true);
  assert.equal(containsDuplicate([]), false);
});
