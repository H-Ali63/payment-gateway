// TShirtCard.js
import React from "react";
import TShirt from "../assets/tshirt.jpg";

const TShirtCard = ({ handlePayment }) => {
  return (
    <div className="card">
      <img src={TShirt} alt="T-Shirt" />
      <h3>US Polo T-Shirt</h3>
      <p>
        Price: ₹500 <strike>₹590</strike> <span>(17% off)</span>
      </p>
      <button className="button" onClick={() => handlePayment(500)}>
        Buy Now
      </button>
    </div>
  );
};

export default TShirtCard;
