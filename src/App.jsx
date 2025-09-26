import React from "react";
import LoginMessage from "./components/LoginMessage";
import StreamerList from "./components/StreamerList";
import ProductList from "./components/ProductList";
import Navbar from "./components/Navbar";
import ProductFilter from "./components/ProductFilter";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Esercizio 1 - LoginMessage</h2>
      <LoginMessage isLoggedIn={true} />

      <h2>Esercizio 2 - Lista Streamer</h2>
      <StreamerList />

      <h2>Esercizio 3 - ProductList (Caricamento)</h2>
      <ProductList />

      <h2>Esercizio 4 - Navbar Attiva</h2>
      <Navbar />

      <h2>Esercizio 5 - Filtri su lista prodotti</h2>
      <ProductFilter />
    </div>
  );
}

export default App;
