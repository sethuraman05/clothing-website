import React from "react";
import Imgone from "../assets/imgone.svg";
import Imgtwo from "../assets/imgtwo.svg";
import Imgthree from "../assets/imgthree.svg";
import Imgfour from "../assets/imgfour.svg";
import img5 from "../assets/imgfive.svg";
import Imgsix from "../assets/imgsix.svg";
import Imgseven from "../assets/imgseven.svg";

const Cerocel5 = () => {
  return (
    <div className="container py-5">

   
      <div className="text-center mb-4">
        <h2>Follow Us On Instagram</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit
          <br />
          Blanditiis veritatis voluptatum unde perferendis
        </p>
      </div>

    
      <div className="row g-0 justify-content-center my-5">

        <div className="col-6 col-md-4 col-lg">
          <img src={Imgone} alt="" className="img-fluid zoomin" />
        </div>

        <div className="col-6 col-md-4 col-lg">
          <img src={Imgtwo} alt="" className="img-fluid zoomout" />
        </div>

        <div className="col-6 col-md-4 col-lg">
          <img src={img5} alt="" className="img-fluid zoomin" />
        </div>

        <div className="col-6 col-md-4 col-lg">
          <img src={Imgthree} alt="" className="img-fluid zoomout" />
        </div>

        <div className="col-6 col-md-4 col-lg">
          <img src={Imgfour} alt="" className="img-fluid zoomin" />
        </div>

        <div className="col-6 col-md-4 col-lg">
          <img src={Imgsix} alt="" className="img-fluid zoomout" />
        </div>

        <div className="col-6 col-md-4 col-lg">
          <img src={Imgseven} alt="" className="img-fluid zoomin" />
        </div>

      </div>
    </div>
  );
};

export default Cerocel5;
