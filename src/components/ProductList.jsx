import React, { useState, useEffect } from "react";

const ProductList = () => {
  const [status, setStatus] = useState("loading"); // loading, error, success
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simula caricamento dati
    setTimeout(() => {
      // Cambiare per testare error/success
      const simulateError = false;
      if (simulateError) {
        setStatus("error");
        setError("Errore nel caricamento prodotti.");
      } else {
        setStatus("success");
        setProducts([
          { id: 1, nome: "Prodotto1" },
          { id: 2, nome: "Prodotto2" },
        ]);
      }
    }, 1500);
  }, []);

  if (status === "loading") return <div>Caricamento...</div>;
  if (status === "error") return <div>{error}</div>;
  if (status === "success") {
    return (
      <ul>
        {products.map(p => (
          <li key={p.id}>{p.nome}</li>
        ))}
      </ul>
    );
  }
  return null;
};

export default ProductList;
