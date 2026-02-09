import React from "react";
import final1 from "../assets/image 2.svg";
import final2 from "../assets/image 3.svg";
import "../App.css";

const Cerocel7 = () => {
  return (
    <div className="container-fluid py-5 final">
      <div className="row align-items-center text-center text-lg-start">
        
        
        <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
          <img src={final1} alt="" className="img-fluid final-img" />
        </div>

       
        <div className="col-lg-6 col-md-12 hero">
          <h2 className="fw-bold">Subscribe To Our Newsletter</h2>

          <p className="mt-3">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            At et amet quibusdam rem eligendi tempore.
          </p>

          <input
            className="form-control mx-auto my-3 input"
            type="email"
            placeholder="micheal@gmail.com"
          />

          <button className="btn btn-dark px-5 py-2 cero6">
            Subscribe Now
          </button>
        </div>

      
        <div className="col-lg-3 col-md-6 mt-4 mt-lg-0">
          <img src={final2} alt="" className="img-fluid final-img" />
        </div>

      </div>
    </div>
  );
};

export default Cerocel7;
