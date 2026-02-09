import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";   

import cimg1 from "../assets/image.svg";
import cimg2 from "../assets/images.svg";
import cimg3 from "../assets/images1.svg";
import cimg4 from "../assets/images2.svg";
import cimg5 from "../assets/ultimate.svg";
import cimg6 from "../assets/sale.svg";
import cimg7 from "../assets/logo.svg";
import cimg8 from "../assets/logo1.svg";
import cimg10 from "../assets/logo2.svg";
import cimg11 from "../assets/logo3.svg";
import cimg12 from "../assets/logo4.svg";

const Cerocel = () => {

  const navigate = useNavigate();

  return (
    <div>
      <div className="container-fluid py-5">

        <div className="row align-items-center hero-box text-center">

         
          <div className="col-12 col-md-4 mb-4 mb-md-0">
            <img src={cimg1} className="img-fluid model-img" alt="" />
          </div>

       
          <div className="col-12 col-md-4 hero-center">
            <img src={cimg2} className="img-fluid mini-img mb-3" alt="" />

            <div className="my-3">
              <img src={cimg5} className="img-fluid title-img" alt="" />
              <img src={cimg6} className="img-fluid title-img mt-2" alt="" />
            </div>

            <p className="hero-sub">NEW COLLECTION</p>

            
            <button 
              className="btn btn-dark px-4 py-2 my-3"
              onClick={() => navigate("/shop")}  
            >
              SHOP NOW
            </button>

            <img src={cimg3} className="img-fluid mini-img mt-3" alt="" />
          </div>

      
          <div className="col-12 col-md-4">
            <img src={cimg4} className="img-fluid model-img" alt="" />
          </div>

        </div>

    
        <div className="row text-center align-items-center mt-5 brand-row">
          <div className="marquee"> 
            <div className="marquee-track"> 
              <img src={cimg7} alt="" />
              <img src={cimg8} alt="" />
              <img src={cimg10} alt="" /> 
              <img src={cimg11} alt="" /> 
              <img src={cimg12} alt="" />
              
          
              <img src={cimg7} alt="" /> 
              <img src={cimg8} alt="" /> 
              <img src={cimg10} alt="" /> 
              <img src={cimg11} alt="" />
              <img src={cimg12} alt="" />
            </div> 
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cerocel;
