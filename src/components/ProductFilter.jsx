import React, { useState } from "react";

const products = [
  { id: 1, nome: "Prodotto A", categoria: "Elettronica", prezzo: 100 },
  { id: 2, nome: "Prodotto B", categoria: "Abbigliamento", prezzo: 50 },
  { id: 3, nome: "Prodotto C", categoria: "Elettronica", prezzo: 150 },
];

const categories = [...new Set(products.map(p => p.categoria))];

const ProductFilter = () => {
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredProducts = selectedCategory
    ? products.filter(p => p.categoria === selectedCategory)
    : products;

  return (
    <div>
      <select onChange={e => setSelectedCategory(e.target.value)} value={selectedCategory}>
        <option value="">Tutti</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <ul>
        {filteredProducts.map(p => (
          <li key={p.id}>
            {p.nome} - {p.categoria} - €{p.prezzo}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductFilter;
