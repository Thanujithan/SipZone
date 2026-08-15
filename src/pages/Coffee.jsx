import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Coffee.css";

const coffeeProducts = [
  {
    id: 1,
    name: "Cappuccino",
    price: 750,
    image: "/images/cappuccino.jpg",
    description: "Rich espresso with steamed milk and soft foam.",
  },
  {
    id: 2,
    name: "Iced Coffee",
    price: 850,
    image: "/images/iced-coffee.jpg",
    description: "Chilled coffee with creamy smooth flavour.",
  },
  {
    id: 3,
    name: "Espresso",
    price: 550,
    image: "/images/espresso.jpg",
    description: "Strong, bold and freshly brewed espresso.",
  },
  {
    id: 4,
    name: "Cold Brew",
    price: 850,
    image: "/images/cold-brew.jpg",
    description: "Slow-brewed cold coffee with a bold and refreshing flavour.",
  },
  {
    id: 5,
    name: "Latte",
    price: 850,
    image: "/images/Latte.jpg",
    description: "Smooth espresso blended with creamy steamed milk.",
  },
  {
    id: 6,
    name: "Mocha",
    price: 850,
    image: "/images/Mocha.jpg",
    description: "Rich espresso blended with creamy milk and chocolate.",
  },
];

function Coffee() {
  return (
    <div className="coffeePage">
      <Navbar />

      <section className="coffeeHero">
        <p className="coffeeTag">SIPZONE COFFEE</p>

        <h1>
          Brewed with <span>Passion.</span>
        </h1>

        <p>
          Discover rich, bold and creamy coffee crafted for every mood.
        </p>
      </section>

      <section className="coffeeGrid">
        {coffeeProducts.map((coffee) => (
          <div className="coffeeCard" key={coffee.id}>
            <div className="coffeeImageWrap">
              <img src={coffee.image} alt={coffee.name} />
              <span className="coffeeBadge">Coffee</span>
            </div>

            <div className="coffeeContent">
              <div className="coffeeTop">
                <h3>{coffee.name}</h3>
                <span>★ 4.9</span>
              </div>

              <p>{coffee.description}</p>

              <div className="coffeeBottom">
                <div className="coffeePrice">
                  <small>LKR</small>
                  <strong>{coffee.price}</strong>
                </div>

                <button>Add to Cart ＋</button>
              </div>
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}

export default Coffee;