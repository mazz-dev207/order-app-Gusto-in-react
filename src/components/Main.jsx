function Categories() {
  const categories = ["Toate", "Pizza", "Burgeri", "Paste", "Deserturi"];

  return (
    <section className="types" aria-label="Categorii de preparate">
      {categories.map((category) => (
        <button key={category} type="button">
          {category}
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

export default function Main({ products }) {
  return (
    <main>
      <Categories />
      <CardComponent products={products} />
    </main>
  );
}
