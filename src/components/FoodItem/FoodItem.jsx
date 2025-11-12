import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import "./FoodItem.css";

const FoodItem = ({ name, description, id, imageUrl, price }) => {
  const { increaseQty, decreaseQty, quantities } = useContext(StoreContext);

  // ADDED: data URL placeholder used as fallback when image fails to load (no new asset file needed)
  const PLACEHOLDER_SVG =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="%23e9ecef"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-size="20">Image not available</text></svg>';

  const handleImgError = (e) => {
    // prevent infinite loop if placeholder also errors
    if (e?.target?.dataset?.errored) return;
    e.target.dataset.errored = "true";
    e.target.src = PLACEHOLDER_SVG;
  };

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center">
      <div className="food-card">
        <Link to={`/food/${id}`}>
          {/* ADDED: onError fallback to show placeholder SVG when backend image missing or blocked */}
          <img src={imageUrl} alt={name} className="food-img" onError={handleImgError} />
        </Link>

        <div className="food-body">
          <h5 className="food-title">{name}</h5>
          <p className="food-desc">{description}</p>
          <div className="food-price-rating">
            <span className="food-price">&#8377;{price}.00</span>
            <div className="food-rating">
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-half"></i>
              <small>(4.5)</small>
            </div>
          </div>
        </div>

        <div className="food-footer">
          <Link className="btn btn-success btn-sm" to={`/food/${id}`}>
            View Food
          </Link>

          {quantities[id] > 0 ? (
            <div className="qty-controls">
              <button
                className="btn-qty minus"
                onClick={() => decreaseQty(id)}
              >
                <i className="bi bi-dash"></i>
              </button>
              <span className="qty-value">{quantities[id]}</span>
              <button
                className="btn-qty plus"
                onClick={() => increaseQty(id)}
              >
                <i className="bi bi-plus"></i>
              </button>
            </div>
          ) : (
            <button
              className="btn-add-to-cart"
              onClick={() => increaseQty(id)}
            >
              <i className="bi bi-cart-plus"></i> Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodItem;


// old code 

// import React, { useContext } from "react";
// import { Link } from "react-router-dom";
// import { StoreContext } from "../../context/StoreContext";
// import "./FoodItem.css"; 

// const FoodItem = ({ name, description, id, imageUrl, price }) => {
//   const { increaseQty, decreaseQty, quantities } = useContext(StoreContext);

//   return (
//     <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center">
//       <div className="card" style={{ maxWidth: "320px" }}>
//         <Link to={`/food/${id}`}>
//           <img
//             src={imageUrl}
//             className="card-img-top"
//             alt="Product Image"
//             height={300}
//             width={60}
//           />
//         </Link>
//         <div className="card-body">
//           <h5 className="card-title">{name}</h5>
//           <p className="card-text">{description}</p>
//           <div className="d-flex justify-content-between align-items-center">
//             <span className="h5 mb-0">&#8377;{price}.00</span>
//             <div>
//               <i className="bi bi-star-fill text-warning"></i>
//               <i className="bi bi-star-fill text-warning"></i>
//               <i className="bi bi-star-fill text-warning"></i>
//               <i className="bi bi-star-fill text-warning"></i>
//               <i className="bi bi-star-half text-warning"></i>
//               <small className="text-muted">(4.5)</small>
//             </div>
//           </div>
//         </div>
//         <div className="card-footer d-flex justify-content-between bg-light">
//           <Link className="btn btn-success btn-sm" to={`/food/${id}`}>
//             View Food
//           </Link>
//           {quantities[id] > 0 ? (
//             <div className="d-flex align-items-center gap-2">
//               <button
//                 className="btn btn-danger btn-sm"
//                 onClick={() => decreaseQty(id)}
//               >
//                 <i className="bi bi-dash-circle"></i>
//               </button>
//               <span className="fw-bold">{quantities[id]}</span>
//               <button
//                 className="btn btn-success btn-sm"
//                 onClick={() => increaseQty(id)}
//               >
//                 <i className="bi bi-plus-circle"></i>
//               </button>
//             </div>
//           ) : (
//             <button
//               className="btn btn-primary btn-sm"
//               onClick={() => increaseQty(id)}
//             >
//               <i className="bi bi-plus-circle"></i>
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FoodItem;
