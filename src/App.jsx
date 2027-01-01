import React from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import produse from "../produse.json";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = React.useState("");
  function checkSearch(inputConst) {
    setSearchTerm(inputConst);
  }
  return (
    <>
      <Header searchTerm={searchTerm} checkSearch={checkSearch} />
      <Main products={produse} searchTerm={searchTerm} />
      <Cart />
      <Footer />
    </>
  );
}

export default App;
