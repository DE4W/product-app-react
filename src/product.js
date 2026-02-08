import React from 'react';

const products = [
  { id: 1, name: 'Laptop', price: 999.99 },
  { id: 2, name: 'Smartphone', price: 499.99 },
  { id: 3, name: 'Tablet', price: 299.99 },
  { id: 4, name: 'Headphones', price: 199.99 },
  { id: 5, name: 'Smartwatch', price: 199.99 },
  { id: 6, name: 'Camera', price: 599.99 },
  { id: 7, name: 'Printer', price: 149.99 },
  { id: 8, name: 'Monitor', price: 249.99 },
  { id: 9, name: 'Keyboard', price: 89.99 },
  { id: 10, name: 'Mouse', price: 49.99 },
];

export function Product({ id, name, price }) {
  return (
    <div className="product" style={{ borderBottom: '1px solid #ddd', padding: '8px 0' }}>
      <div><strong>ID:</strong> {id}</div>
      <div><strong>Name:</strong> {name}</div>
      <div><strong>Price:</strong> ${price}</div>
    </div>
  );
}

export default function ProductList() {
  return (
    <section>
      <h2>Products</h2>
      {products.map((p) => (
        <Product key={p.id} {...p} />
      ))}
    </section>
  );
}