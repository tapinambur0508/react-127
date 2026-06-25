interface Order {
  id: number;
  price: number;
  status: string;
}

interface User {
  id: string;
  name: string;
  age: number;
}

interface OrderResponse {
  items: Order[];
  meta: {
    page: number;
    perPage: number;
    totalItems: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

interface UserResponse {
  items: User[];
  meta: {
    page: number;
    perPage: number;
    totalItems: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

interface APIResponse<T> {
  items: T[];
  meta: {
    page: number;
    perPage: number;
    totalItems: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

const orderResponse: APIResponse<Order> = {
  items: [{ id: 1, price: 100, status: "Active" }],
  meta: {
    page: 1,
    perPage: 20,
    totalItems: 1,
    hasNext: false,
    hasPrevious: false,
  },
};

const userResponse: APIResponse<User> = {
  items: [
    { id: "e0024582-3c78-4df9-820d-26b9e68a6986", name: "Peter", age: 18 },
  ],
  meta: {
    page: 1,
    perPage: 20,
    totalItems: 1,
    hasNext: false,
    hasPrevious: false,
  },
};

// function getFirstElement(arr: number[] | string[]): number | string {
//   return arr[0];
// }

// const res1 = getFirstElement([1, 2, 3, 4]); // 1

// if (typeof res1 === "number") {
//   res1;
// }

function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

const res1 = getFirstElement<number>([1, 2, 3, 4]);
const res2 = getFirstElement<string>(["a", "b", "c", "d"]);
const res3 = getFirstElement<User>([
  { id: "e0024582-3c78-4df9-820d-26b9e68a6986", name: "Peter", age: 18 },
]);
