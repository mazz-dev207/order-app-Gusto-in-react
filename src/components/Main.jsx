import Cards from "./Cards";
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

export default function Main({ products }) {
  return (
    <main>
      <Categories />
      <Cards products={products} />
    </main>
  );
}
