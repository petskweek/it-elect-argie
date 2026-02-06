import React from "react";
import { FaCartPlus } from "react-icons/fa";

function Card({ product, onBuy }) {
  const { title, price, description = "", images = [] } = product || {};
  const placeholderImg = "https://via.placeholder.com/400x300?text=No+Image";
  const imgSrc = Array.isArray(images) && images.length > 0 ? images[0] : placeholderImg;
  const shortDescription =
    description.length > 100 ? description.slice(0, 97) + "..." : description;

  const handleBuy = () => {
    if (typeof onBuy === "function") onBuy(product);
  };

  return (
    <div className="card">
      <img
        src={imgSrc}
        alt={title}
      />
      <h2>{title}</h2>
      <p className="description">{shortDescription}</p>
      <p className="price">${price}</p>
      <div className="mt-4">
        <button
          aria-label={`Add ${title} to cart`}
          onClick={handleBuy}
        >
          <FaCartPlus className="icon" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}

export default Card;
