/**
 * - Типізація функцій
 * - Типізація аргументів
 * - Тип значення, яке повертає функція
 * - Опціональні параметри
 */

function sum(a: number, b: number): number {
  return a + b;
}

sum(1, 1);
sum(2, 2);
sum(1, "Hello");

function greeting(name?: string): string {
  if (name === undefined) {
    return "Hello, stranger";
  }

  return `Hello, ${name}`;
}

greeting();
greeting("Dave");
greeting(undefined);

function calculateTax(price: number, tax: number = 20): number {
  return price + (price * tax) / 100;
}

calculateTax(200);
calculateTax(200, 15);

function hello(): void {
  console.log("Hello");
}
