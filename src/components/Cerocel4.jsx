import React from "react";
import imag from "../assets/imag.svg";


const Cerocel4 = () => {
  return (
    <div className="product-section">

  
      <div className="product-card">

        <div className="product-left">
          <img src={imag} alt="Model" className="model-img" />

          
        </div>

        <div className="product-right">
          <small className="category">Women Collection</small>
          <h2>Peaky Blinders</h2>

          <h6>Description</h6>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Scelerisque duis ultrices sollicitudin aliquam sem.
          </p>

          <div className="size">
            Size: <span>M</span>
          </div>

          <h4 className="price">$100.00</h4>

          <button className="buy-btn">Buy Now</button>
        </div>
      </div>

      
      <div className="features">
        <div>
          High Quality
          <span>crafted from top materials</span>
        </div>
        <div>
          Warranty Protection
          <span>Over 2 years</span>
        </div>
        <div>
          Free Shipping
          <span>Order over $150</span>
        </div>
        <div>
          24 / 7 Support
          <span>Dedicated support</span>
        </div>
      </div>

    </div>
  );
};

export default Cerocel4;
