interface Order {
  id: number;
  price: number;
  status: string;
}

function getOrders(): Promise<Order[]> {
  return new Promise((resolve) => {
    resolve([
      { id: 1, price: 100, status: "Active" },
      { id: 2, price: 150, status: "Pending" },
    ]);
  });
}

getOrders().then((orders) => orders.map((order) => order.id));
