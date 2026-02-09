import React, { useState } from "react";
import Routes1 from "../components/Routes1";
import { useNavigate } from "react-router-dom";

const Mainroutes = () => {
  const navigate = useNavigate();

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [selectedBrands, setSelectedBrands] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  // Filter Logic
  const filteredProducts = Routes1.filter((item) => {
    if (selectedColor && item.color !== selectedColor) return false;
    if (selectedPrice && item.price !== selectedPrice) return false;
    if (selectedBrands && item.Brands !== selectedBrands) return false;
    if (selectedSize && !item.Size.includes(selectedSize)) return false;
    return true;
  });

  return (
    <div className="shop-container d-flex">

      {/* FILTER SIDEBAR */}
      <aside className="filter-sidebar">
        <h4>Filters</h4>

        {/* SIZE FILTER */}
        <div className="filter-block">
          <h5>Size</h5>
          <div className="sizes">
            {["S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                onClick={() =>
                  setSelectedSize(selectedSize === size ? null : size)
                }
                className={selectedSize === size ? "active-filter" : ""}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* COLOR FILTER */}
        <div className="filter-block">
          <h5>Colors</h5>
          <div className="colors">
            {["red","orange","yellow","green","cyan","blue","purple","pink","black"].map((c) => (
              <span
                key={c}
                className={`color ${c} ${selectedColor === c ? "active-color" : ""}`}
                onClick={() =>
                  setSelectedColor(selectedColor === c ? null : c)
                }
              ></span>
            ))}
          </div>

          <button onClick={() => setSelectedColor(null)} className="butttoon">
            All Colors
          </button>
        </div>

        {/* PRICE FILTER */}
        <div className="filter-block">
          <h5>Prices</h5>
          <ul>
            {[50, 60, 70].map((p) => (
              <li
                key={p}
                onClick={() =>
                  setSelectedPrice(selectedPrice === p ? null : p)
                }
                className={selectedPrice === p ? "active-filter" : ""}
              >
                ${p}
              </li>
            ))}
          </ul>

          <button onClick={() => setSelectedPrice(null)} className="butttoon">
            All Prices
          </button>
        </div>

        {/* BRAND FILTER */}
        <div className="filter-block">
          <h5>Brands</h5>
          <ul>
            {["Minimog", "Retrolie", "Vagabond"].map((brand) => (
              <li
                key={brand}
                onClick={() =>
                  setSelectedBrands(selectedBrands === brand ? null : brand)
                }
                className={selectedBrands === brand ? "active-filter" : ""}
              >
                {brand}
              </li>
            ))}
          </ul>

          <button onClick={() => setSelectedBrands(null)} className="butttoon">
            All Brands
          </button>
        </div>

        {/* RESET ALL */}
        <button
          className="butttoon reset-btn"
          onClick={() => {
            setSelectedColor(null);
            setSelectedPrice(null);
            setSelectedBrands(null);
            setSelectedSize(null);
          }}
        >
          Reset All
        </button>
      </aside>

      {/* PRODUCT GRID */}
      <section className="product-grid">
        {filteredProducts.length === 0 ? (
          <h2 className="my-5 mx-4">No Products here</h2>
        ) : (
          filteredProducts.map((item) => (
            <div
              key={item.id}
              className="card-mg"
              onClick={() => navigate(`/view/${item.id}`)}
              style={{ cursor: "pointer" }}
            >
              <img src={item.img} alt={item.name} />
              <h4 className="my-3">{item.name}</h4>
              <h5>${item.price}</h5>
              <small>{item.Size.join(" - ")}</small>
            </div>
          ))
        )}
      </section>

    </div>
  );
};

export default Mainroutes;
