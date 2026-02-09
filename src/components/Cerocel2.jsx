import React from "react";
import cmg from "../assets/timer.svg";
import cmg1 from "../assets/img1.svg";
import cmg2 from "../assets/img2.svg";
import cmg3 from "../assets/img3.svg";

const Cerocel2 = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        
        <div className="col-12 col-md-6 text-center text-md-start mb-4 mb-md-0 cero5">
          <h1>Deals Of The Month</h1>

          <p className="mt-3">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            <br />
            Ab, nobis. Laudantium natus ex error labore sed porro
            <br />
            possimus eum eaque consectetur aperiam.
          </p>

          <button className="btn btn-dark px-5 cero4 my-3">
            Buy Now
          </button>

          <h2 className="mt-4">Hurry, Before It's Too Late!</h2>

          <img src={cmg} alt="" className="img-fluid mt-3" />
        </div>

        
        <div className="col-12 col-md-6">
          <div
            id="carouselExampleAutoplaying"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-indicators cero-dots">
              <button
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide-to="0"
                className="active bg-dark"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide-to="1"
                className="bg-dark"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide-to="2"
                className="bg-dark"
              ></button>
            </div>

            
            <div className="carousel-inner text-center my-5">
              <div className="carousel-item active">
                <img src={cmg1} className="img-fluid ceros" alt="slide 1" />
              </div>

              <div className="carousel-item">
                <img src={cmg2} className="img-fluid ceros" alt="slide 2" />
              </div>

              <div className="carousel-item">
                <img src={cmg3} className="img-fluid ceros" alt="slide 3" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cerocel2;
