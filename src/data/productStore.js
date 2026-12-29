// Penyimpanan data di memori (array), tanpa database
const productList = [
  { id: 1, name: 'Buku', price: 15000 },
  { id: 2, name: 'Pulpen', price: 5000 },
];

export const getAll = () => productList;

export const getById = (id) => productList.find((item) => item.id === id) ?? null;

export const insert = ({ name, price }) => {
  const lastId = productList.reduce((max, item) => Math.max(max, item.id), 0);
  const newProduct = { id: lastId + 1, name, price };
  productList.push(newProduct);
  return newProduct;
};
