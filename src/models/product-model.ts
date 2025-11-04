export interface Product {
  id: number;
  name: string;
  price: number;
}

export const products: Product[] = [
  { id: 1, name: "Pensil", price: 3000 },
  { id: 2, name: "Buku Tulis", price: 5000 },
];
