function Categories() {
  const categories = ["Toate", "Pizza", "Burgeri", "Paste", "Deserturi"];

  return (
    <main>
      <section className="types" aria-label="Categorii de preparate">
        {categories.map((category) => (
          <button key={category} type="button">
            {category}
          </button>
        ))}
      </section>
    </main>
  );
}
export default function Main() {
  return (
    <>
      <Categories />
      <section className="cards">
        <div className="card">
          <img src="https://via.placeholder.com/300x200" alt="Preparat 1" />
          <div className="card-content">
            <h3>Preparat 1</h3>
            <p>Descrierea preparatului 1.</p>
            <div className="card-footer">
              <span className="price">25 RON</span>
              <button type="button">Adaugă în coș</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
