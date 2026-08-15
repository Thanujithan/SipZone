import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useCart from "../context/useCart";
import "./Menu.css";

const products = [
  {
    id: 1,
    name: "Cappuccino",
    category: "Coffee",
    price: 750,
    image: "/images/cappuccino.jpg",
    description: "Rich espresso with steamed milk and soft foam.",
  },
  {
    id: 2,
    name: "Iced Coffee",
    category: "Coffee",
    price: 850,
    image: "/images/iced-coffee.jpg",
    description: "Chilled coffee with creamy smooth flavour.",
  },
  {
    id: 3,
    name: "Espresso",
    category: "Coffee",
    price: 550,
    image: "/images/espresso.jpg",
    description: "Strong, bold and freshly brewed espresso.",
  },
  {
    id: 4,
    name: "Cold Brew",
    category: "Coffee",
    price: 850,
    image: "/images/cold-brew.jpg",
    description: "Slow-brewed cold coffee with a bold and refreshing flavour.",
  },
  {
    id: 5,
    name: "Latte",
    category: "Coffee",
    price: 850,
    image: "/images/Latte.jpg",
    description: "Smooth espresso blended with creamy steamed milk.",
  },
   {
    id: 6,
    name: "Mocha",
    category: "Coffee",
    price: 850,
    image: "/images/Mocha.jpg",
    description: "Rich espresso blended with creamy milk and chocolate.",
  },
  {
    id: 7,
    name: "Mango Juice",
    category: "Juice",
    price: 650,
    image: "/images/mango.jpg",
    description: "Fresh tropical mango blended to perfection.",
  },
  {
    id: 8,
    name: "Orange Juice",
    category: "Juice",
    price: 600,
    image: "/images/orange.jpg",
    description: "Refreshing citrus juice made from fresh oranges.",
  },
  {
    id: 9,
    name: "Watermelon Juice",
    category: "Juice",
    price: 600,
    image: "/images/watermelon.jpg",
    description: "Refreshing and hydrating juice made from fresh watermelons.",
  },
  {
    id: 10,
    name: "Pineapple Juice",
    category: "Juice",
    price: 600,
    image: "/images/pineapple.jpg",
    description: "A sweet and tangy tropical drink bursting with fresh pineapple flavour.",
  },
  {
    id: 11,
    name: "Strawberry Juice",
    category: "Juice",
    price: 600,
    image: "/images/strawberry.jpg",
    description: "A naturally sweet and fruity drink bursting with fresh strawberry flavour.",
  },
  {
    id: 12,
    name: "Mixed Fruit Juice",
    category: "Juice",
    price: 600,
    image: "/images/mixfruit.jpg",
    description: "A delicious blend of fresh fruits packed with sweet and refreshing flavours.",
  },
  {
    id: 13,
    name: "Strawberry Smoothie",
    category: "Smoothie",
    price: 900,
    image: "/images/strawberry-smoothie.jpg",
    description: "Creamy strawberry smoothie with a fruity finish.",
  },
  {
    id: 14,
    name: "Mango Smoothie",
    category: "Smoothie",
    price: 900,
    image: "/images/mango-smoothie.jpg",
    description: "A rich and velvety smoothie bursting with sweet tropical mango flavour.",
  },
  {
    id: 15,
    name: "Banana Smoothie",
    category: "Smoothie",
    price: 900,
    image: "/images/banana-smoothie.jpg",
    description: "Smooth and creamy with the naturally sweet taste of ripe bananas.",
  },
  {
    id: 16,
    name: "Mixed Berry Smoothie",
    category: "Smoothie",
    price: 900,
    image: "/images/mix-smoothie.jpg",
    description: "A creamy blend of mixed berries with a sweet and refreshing taste.",
  },
  {
    id: 17,
    name: "Chocolate Banana Smoothie",
    category: "Smoothie",
    price: 900,
    image: "/images/choco-smoothie.jpg",
    description: "A delicious blend of rich chocolate and sweet banana with a smooth, creamy taste.",
  },
  {
    id: 18,
    name: "Tropical Fruit Smoothie",
    category: "Smoothie",
    price: 900,
    image: "/images/trop-smoothie.jpg",
    description: "A refreshing tropical blend of mango, pineapple and fresh fruits with a smooth, creamy taste.",
  },
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { addToCart } = useCart();
  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  return (
    <div className="menuPage">
      <Navbar />

      <section className="menuHero">
        <p className="menuTag">SIPZONE MENU</p>

        <h1>
          Crafted for Every <span>Mood.</span>
        </h1>

        <p className="menuDescription">
          Explore handcrafted coffees, refreshing juices and creamy
          smoothies made with premium ingredients.
        </p>

        <div className="menuFilters">
          {["All", "Coffee", "Juice", "Smoothie"].map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "filterBtn active" : "filterBtn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category === "All" ? "All Drinks" : category}
            </button>
          ))}
        </div>
      </section>

        <section className="productsGrid">
        {filteredProducts.map((product) => (
          <div className="productCard" key={product.id}>
            <div className="productImageWrap">
              <img src={product.image} alt={product.name} />

              <div className="productBadge">
                {product.category}
              </div>

              <button className="heartBtn">♡</button>
            </div>

            <div className="productContent">
              <div className="productTop">
                <h3>{product.name}</h3>
                <span className="rating">★ 4.9</span>
              </div>

              <p>{product.description}</p>

              <div className="productBottom">
                <div className="price">
                  <small>LKR</small>
                  <strong>{product.price}</strong>
                </div>

                <button
                  className="addCartBtn"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart <span>＋</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default Menu;