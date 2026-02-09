import React from "react";
import img13 from "../assets/section1.svg";
import img14 from "../assets/section2.svg";
import imgss1 from "../assets/stars.svg";

const testimonials = [
  {
    img: img13,
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, voluptates corporis!",
    name: "Joshmerry M",
  },
  {
    img: img14,
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, voluptates corporis!",
    name: "Joshmerry",
  },
  {
    img: img13,
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, voluptates corporis!",
    name: "Joshmerry M",
  },
];

const Cerocel6 = () => {
  return (
    <div className="bg-light py-5">
      <h2 className="text-center">This Is What Our Customers Say</h2>
      <p className="text-center">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit
      </p>

      <div
        id="testimonialCarousel"
        className="carousel slide"
        data-bs-interval="false"   
      >
        <div className="carousel-inner">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >
              <div className="d-flex justify-content-center">
                <div className="d-flex gap-4 bg-white p-4 rounded shadow w-75">
                  <img src={item.img} alt="" width="80" />
                  <div>
                    <p>{item.text}</p>
                    <img src={imgss1} alt="stars" />
                    <hr />
                    <h5>{item.name}</h5>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            style={{ filter: "invert(1)" }}   
          ></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            style={{ filter: "invert(1)" }}
          ></span>
        </button>
      </div>
    </div>
  );
};

export default Cerocel6;
