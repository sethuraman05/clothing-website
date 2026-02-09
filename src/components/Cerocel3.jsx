import React from "react";
import imgss from "../assets/Imagess.svg";
import imgss1 from "../assets/stars.svg";
import card1 from "../assets/imgsss1.svg";
import card2 from "../assets/imgss2.svg";
import card3 from "../assets/imgss3.svg";
import card4 from "../assets/imgss4.svg";
import card5 from "../assets/imgss5.svg";

const Cerocel3 = () => {

  const products = [
    { img: imgss, name: "Shiny Dress" },
    { img: card1, name: "long Dress" },
    { img: card2, name: "full sweater" },
    { img: card3, name: "colour dress" },
    { img: card4, name: "white shirt" },
    { img: card5, name: "white dress" },
  ];

  return (
    <div className="container py-5">

      <div className="text-center mb-4">
        <h2>New Arrivals</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque <br />
          voluptatibus accusantium cupiditate vitae consectetur nemo
        </p>
      </div>

      <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
        <button className="btn btn-light px-4 boomi">Men's Fashion</button>
        <button className="btn btn-light px-4">Women's Fashion</button>
        <button className="btn btn-light px-4">Women's Accessories</button>
        <button className="btn btn-light px-4">Men's Accessories</button>
        <button className="btn btn-light px-4">Discount Deals</button>
      </div>

      <div className="row g-4">
        {products.map((item, index) => (
          <div key={index} className="col-12 col-sm-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0">

              <img src={item.img} className="card-img-top img-fluid" alt="product" />

              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="">{item.name}</h6>
                  <img src={imgss1} alt="rating" style={{ height: "18px" }} />
                </div>

                <p className="mt-2 mb-1 text-muted">Al Karam</p>
                <p className="text-muted small">(4.1k) Customer Reviews</p>
                <h5 className="fw-bold">$95.50</h5>
              </div>

            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <button className="btn btn-dark px-5 cero7">View More</button>
      </div>

    </div>
  );
};

export default Cerocel3;
