import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Cerocel from "./components/Cerocel";
import Cerocel2 from "./components/Cerocel2";
import Cerocel3 from "./components/Cerocel3";
import Cerocel4 from "./components/Cerocel4";
import Cerocel5 from "./components/Cerocel5";
import Cerocel6 from "./components/Cerocel6";
import Cerocel7 from "./components/Cerocel7";
import Footer from "./components/Footer";
import Mainroutes from "./components/Mainroutes";
import Viewpage from "./components/Viewpage";

const Home = () => {
  return (
    <>
      <Cerocel />
      <Cerocel2 />
      <Cerocel3 />
      <Cerocel4 />
      <Cerocel5 />
      <Cerocel6 />
      <Cerocel7 />
    </>
  );
};


const ShopPage = () => {
  return (
    <>
     <Mainroutes />
      <Cerocel4 />
      <Cerocel5 />
     
      <Cerocel7 />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage />} />
          <Route path="/view/:id" element={<Viewpage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
