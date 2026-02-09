import React from "react";
import { useParams } from "react-router-dom";
import Routes1 from "../components/Routes1";

const Viewpage = () => {
  const { id } = useParams();
  const product = Routes1.find((p) => p.id === Number(id));

  if (!product) return <h2>No Product Found</h2>;

  return (
    <div className="viewpage-container">
      
      <div className="view-left">
        <img src={product.img} alt={product.name} className="view-img " />
      </div>

      <div className="view-right d-block ">
        <h2>{product.name}</h2><br />
        <h3>${product.price}</h3><br />

        <h5>Brand: {product.Brands}</h5><br />

        <h6>Color: {product.color}</h6><br />
        <h6>Sizes: {product.Size.join(", ")}</h6><br />

        <button className="view-btn ">Add to Cart</button>
      </div>

    </div>
  );
};

export default Viewpage;
