import { useState } from "react";

function Categories({ activeCategory, handleCategoryClick }) {
  const categories = [
    { id: "all", nume: "Toate" },
    { id: "pizza", nume: "Pizza" },
    { id: "pasta", nume: "Paste" },
    { id: "dessert", nume: "Deserturi" },
    { id: "burger", nume: "Bugeri" },
    { id: "drinks", nume: "Bauturi" },
    { id: "salad", nume: "Salate" },
  ];

  return (
    <section className="types" aria-label="Categorii de preparate">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={activeCategory === category.id ? "active" : ""}
          onClick={() => handleCategoryClick(category.id)}
        >
          {category.nume}
        </button>
      ))}
    </section>
  );
}
function CardComponent({ products }) {
  return (
    <section className="cards">
      {products.map((product) => (
        <article className="card" key={product.id}>
          <img
            src={product.imagine.replace(/^public\//, "/")}
            alt={product.nume}
          />
          <div className="card-content">
            <h3>{product.nume}</h3>
            <p>{product.descriere}</p>
            <div className="card-footer">
              <span className="price">
                {product.pret.toLocaleString("ro-RO")} RON
              </span>
              <button type="button">Adaugă în coș</button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function Main({ products, searchTerm }) {
  const [activeCategory, setActiveCategory] = useState("all");
  function handleCategoryClick(category) {
    setActiveCategory(category);
  }
  const filtredproducts = products.filter((product) => {
    const filtergen =
      activeCategory === "all" || activeCategory === product.categorie;
    const filterTitle = product.nume
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return filtergen & filterTitle;
  });
  return (
    <main>
      <Categories
        activeCategory={activeCategory}
        handleCategoryClick={handleCategoryClick}
      />
      <CardComponent products={filtredproducts} />
    </main>
  );
}
