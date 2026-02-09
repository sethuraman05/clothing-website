import React from "react";
import logo from "../assets/FASCO.svg";

const Footer = () => {
  return (
    <footer className="container-fluid py-4">
      <div className="">
        
        <div className="row align-items-center text-center text-md-start">
          
         
          <div className="col-12 col-md-3 mb-3 mb-md-0">
            <img src={logo} alt="Fasco Logo" className="img-fluid" />
          </div>

      
          <div className="col-12 col-md-9">
            <div className="d-flex flex-wrap justify-content-center justify-content-md-end gap-3">
              <p className="mb-0">Support Center</p>
              <p className="mb-0">Invoicing</p>
              <p className="mb-0">Contract</p>
              <p className="mb-0">Careers</p>
              <p className="mb-0">Blogs</p>
              <p className="mb-0">FAQs</p>
            </div>
          </div>
        </div>

        <hr className="my-4" />
        <p className="text-center mb-0">
          © 2022 Xpro. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
