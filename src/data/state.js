let orders = [];
let nextId = 1;

export const seedOrders = [
  { id: 1, customer: 'Rina', item: 'Matcha KitKat', origin: 'Tokyo', qty: 2 },
  { id: 2, customer: 'Dimas', item: 'Skincare', origin: 'Seoul', qty: 1 },
];

export const setOrders = (list) => {
  orders = list;
  nextId = list.length + 1;
};

export const getOrders = () => orders;

export const findOrder = (id) => orders.find((order) => order.id === id);

export const addOrder = (data) => {
  const newOrder = { id: nextId, ...data };
  nextId++;
  orders.push(newOrder);
};

export const updateOrder = (id, data) => {
  const index = orders.findIndex((order) => order.id === id);
  orders[index] = { ...orders[index], ...data };
};

export const deleteOrder = (id) => {
  orders = orders.filter((order) => order.id !== id);
};
