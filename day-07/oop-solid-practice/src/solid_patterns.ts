/**
 * Day 07 OOP in TypeScript & SOLID Principles:
 * S - Single Responsibility Principle (OrderCalculator, OrderFormatter, InMemoryOrderStore)
 * O - Open/Closed Principle (DiscountStrategy implementations)
 * L - Liskov Substitution Principle (Shape abstract class -> Rectangle, Square)
 * I - Interface Segregation Principle (ReadableStore vs WritableStore)
 * D - Dependency Inversion Principle (OrderNotifier depends on MessageChannel)
 */

export interface LineItem {
  readonly sku: string;
  readonly unitPrice: number;
  readonly quantity: number;
}

// O: Open/Closed Principle — new discount rules can be added without modifying OrderCalculator.
export interface DiscountStrategy {
  readonly label: string;
  apply(subtotal: number): number;
}

export class PercentageDiscount implements DiscountStrategy {
  readonly label: string;
  private readonly percent: number;

  constructor(percent: number) {
    if (percent < 0 || percent > 100) {
      throw new RangeError("percent must be between 0 and 100");
    }
    this.percent = percent;
    this.label = `${percent}% off`;
  }

  apply(subtotal: number): number {
    return Number((subtotal * (1 - this.percent / 100)).toFixed(2));
  }
}

export class ThresholdFlatDiscount implements DiscountStrategy {
  readonly label: string;
  private readonly minSubtotal: number;
  private readonly flatAmount: number;

  constructor(minSubtotal: number, flatAmount: number) {
    if (minSubtotal < 0 || flatAmount < 0) {
      throw new RangeError("discount thresholds must be non-negative");
    }
    this.minSubtotal = minSubtotal;
    this.flatAmount = flatAmount;
    this.label = `$${flatAmount} off >= $${minSubtotal}`;
  }

  apply(subtotal: number): number {
    if (subtotal < this.minSubtotal) {
      return subtotal;
    }
    return Math.max(0, Number((subtotal - this.flatAmount).toFixed(2)));
  }
}

// S: Single Responsibility Principle — calculation separated from formatting & storage.
export class OrderCalculator {
  calculateSubtotal(items: readonly LineItem[]): number {
    return Number(
      items
        .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
        .toFixed(2)
    );
  }

  calculateTotal(
    items: readonly LineItem[],
    discount?: DiscountStrategy
  ): number {
    const subtotal = this.calculateSubtotal(items);
    return discount ? discount.apply(subtotal) : subtotal;
  }
}

export class OrderFormatter {
  formatSummary(orderId: string, total: number, label = "none"): string {
    return `Order ${orderId}: $${total.toFixed(2)} (discount: ${label})`;
  }
}

// I: Interface Segregation Principle — separate read and write capabilities.
export interface ReadableStore<T> {
  getById(id: string): T | undefined;
  listAll(): readonly T[];
}

export interface WritableStore<T> {
  save(id: string, record: T): void;
}

export class InMemoryOrderStore<T>
  implements ReadableStore<T>, WritableStore<T>
{
  private readonly records = new Map<string, T>();

  save(id: string, record: T): void {
    this.records.set(id, record);
  }

  getById(id: string): T | undefined {
    return this.records.get(id);
  }

  listAll(): readonly T[] {
    return [...this.records.values()];
  }
}

// L: Liskov Substitution Principle — immutable Shape hierarchy avoids Rectangle/Square mutation bugs.
export abstract class Shape {
  abstract readonly kind: string;
  abstract area(): number;
}

export class Rectangle extends Shape {
  readonly kind = "rectangle";
  readonly width: number;
  readonly height: number;

  constructor(width: number, height: number) {
    super();
    if (width <= 0 || height <= 0) {
      throw new RangeError("dimensions must be positive");
    }
    this.width = width;
    this.height = height;
  }

  area(): number {
    return this.width * this.height;
  }
}

export class Square extends Shape {
  readonly kind = "square";
  readonly side: number;

  constructor(side: number) {
    super();
    if (side <= 0) {
      throw new RangeError("side must be positive");
    }
    this.side = side;
  }

  area(): number {
    return this.side * this.side;
  }
}

export function totalArea(shapes: readonly Shape[]): number {
  return shapes.reduce((sum, shape) => sum + shape.area(), 0);
}

// D: Dependency Inversion Principle — high-level notifier depends on MessageChannel abstraction.
export interface MessageChannel {
  send(recipient: string, body: string): void;
}

export class OrderNotifier {
  private readonly channel: MessageChannel;

  constructor(channel: MessageChannel) {
    this.channel = channel;
  }

  notifyConfirmation(recipient: string, summary: string): void {
    this.channel.send(recipient, summary);
  }
}
