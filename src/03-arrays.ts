/**
 * - Типізація масивів: тип[] та Array<тип>
 * - Підказки методів та властивостей
 * - Типізація масиву об'єктів
 */

{
  const products: string[] = ["Apple", "Banana", "Orange"];
  products.push("Melon");
  products.push(10);

  products.forEach((product) => product.toLowerCase());
  const var1: number[] = products.map((product) => product.length);
}

{
  interface Product {
    name: string;
    price: number;
    rating: number;
  }

  const products: Product[] = [{ name: "iPhone", price: 100, rating: 5 }];
  products.push(10);

  products.forEach((product) => product.name);
}

const matrix1: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

const matrix2: Array<Array<number>> = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

const cube: number[][][] = [
  [
    [1, 2, 3],
    [1, 2],
    [1, 2, 3],
  ],
  [
    [1, 2, 3],
    [1, 2, 3],
    [1, 2, 3],
  ],
  [
    [1, 2, 3],
    [1, 2, 3],
    [1, 2, 3],
  ],
];
