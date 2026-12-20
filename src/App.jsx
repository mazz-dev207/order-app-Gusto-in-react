import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import produse from "../produse.json";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Main products={produse} />
      <Footer />
    </>
  );
}

export default App;
