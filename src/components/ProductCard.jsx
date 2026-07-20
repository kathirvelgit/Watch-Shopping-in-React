import { useState } from "react";

const ProductCard = ({ product, setCardCount, cartCount }) => {
  const [isClicked, setIsClicked] = useState(false);

  function addToCart() {
    setCardCount(cartCount + 1);
    setIsClicked(true);
  }
  function removeFromCart() {
    setCardCount(cartCount - 1);
    setIsClicked(false);
  }
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <h2>₹{product.price}</h2>
      {isClicked ? (
        <button onClick={removeFromCart}>Remove from Cart</button>
      ) : (
        <button onClick={addToCart}>Add to Cart</button>
      )}
    </div>
  );
};

export default ProductCard;
