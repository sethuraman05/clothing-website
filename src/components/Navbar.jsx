import logo from "../assets/FASCO.svg";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg py-3 custom-navbar">
      <div className="container-fluid px-0">
        <div className="row w-100 align-items-center m-0">

         
          <div className="col-6 col-lg-3 ps-3">
            <a className="navbar-brand" href="#">
              <img src={logo} alt="Fasco" className="nav-logo" />
            </a>
          </div>

          
          <div className="col-6 d-lg-none text-end pe-0">
            <button
              className="navbar-toggler ms-auto"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#fascoNavbar"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

         
          <div className="col-lg-9 collapse navbar-collapse" id="fascoNavbar">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4 text-center mt-3 mt-lg-0">
              <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Deals</a></li>
              <li className="nav-item"><a className="nav-link" href="#">New Arrivals</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Packages</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Sign in</a></li>
              <li className="nav-item mt-2 mt-lg-0">
                <button className="btn btn-dark px-4 signup-btn">Sign Up</button>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
