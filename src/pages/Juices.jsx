import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Juices.css";

const juiceProducts = [
  {
    id: 1,
    name: "Mango Juice",
    price: 650,
    image: "/images/mango.jpg",
    description: "Fresh tropical mango blended to perfection.",
  },
  {
    id: 2,
    name: "Orange Juice",
    price: 600,
    image: "/images/orange.jpg",
    description: "Refreshing citrus juice made from fresh oranges.",
  },
  {
    id: 3,
    name: "Watermelon Juice",
    price: 600,
    image: "/images/watermelon.jpg",
    description: "Refreshing and hydrating juice made from fresh watermelons.",
  },
  {
    id: 4,
    name: "Pineapple Juice",
    price: 600,
    image: "/images/pineapple.jpg",
    description:
      "A sweet and tangy tropical drink bursting with fresh pineapple flavour.",
  },
  {
    id: 5,
    name: "Strawberry Juice",
    price: 600,
    image: "/images/strawberry.jpg",
    description:
      "A naturally sweet and fruity drink bursting with fresh strawberry flavour.",
  },
  {
    id: 6,
    name: "Mixed Fruit Juice",
    price: 600,
    image: "/images/mixfruit.jpg",
    description:
      "A delicious blend of fresh fruits packed with sweet and refreshing flavours.",
  },
];

function Juices() {
  return (
    <div className="juicesPage">
      <Navbar />

      <section className="juicesHero">
        <p className="juicesTag">SIPZONE FRESH JUICES</p>

        <h1>
          Freshness in Every <span>Sip.</span>
        </h1>

        <p>
          Enjoy refreshing fruit juices made with fresh, vibrant and naturally
          delicious ingredients.
        </p>
      </section>

      <section className="juicesGrid">
        {juiceProducts.map((juice) => (
          <div className="juiceCard" key={juice.id}>
            <div className="juiceImageWrap">
              <img src={juice.image} alt={juice.name} />
              <span className="juiceBadge">Fresh Juice</span>
            </div>

            <div className="juiceContent">
              <div className="juiceTop">
                <h3>{juice.name}</h3>
                <span>★ 4.9</span>
              </div>

              <p>{juice.description}</p>

              <div className="juiceBottom">
                <div className="juicePrice">
                  <small>LKR</small>
                  <strong>{juice.price}</strong>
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

export default Juices;