import Header from "./components/Header";
import Banner from "./components/Banner";
import ProductCard from "./components/ProductCard";
import "./App.css";
import { useState } from "react";
import products from "./data/productsData";

const App = () => {
  const [cartCount, setCardCount] = useState(0);
  return (
    <>
      <Header cartCount={cartCount} />
      <Banner />

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cartCount={cartCount}
            setCardCount={setCardCount}
          />
        ))}
      </div>
    </>
  );
};

export default App;
