import { createContext, useEffect, useState } from "react";
import { fetchFoodList } from "../service/foodService";
import axios from "axios";
import {
  addToCart,
  getCartData,
  removeQtyFromCart,
} from "../service/cartService";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {
  const [foodList, setFoodList] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [token, setToken] = useState("");
  // ADDED: loading and error state for food list fetching
  const [loadingFoods, setLoadingFoods] = useState(true);
  const [foodsError, setFoodsError] = useState(null);

  const increaseQty = async (foodId) => {
    if (!token) return; // don't call API without token
    setQuantities((prev) => ({ ...prev, [foodId]: (prev[foodId] || 0) + 1 }));
    await addToCart(foodId, token);
  };

  const decreaseQty = async (foodId) => {
    if (!token) return; // don't call API without token
    setQuantities((prev) => ({
      ...prev,
      [foodId]: prev[foodId] > 0 ? prev[foodId] - 1 : 0,
    }));
    await removeQtyFromCart(foodId, token);
  };

  const removeFromCart = (foodId) => {
    setQuantities((prevQuantities) => {
      const updatedQuantitites = { ...prevQuantities };
      delete updatedQuantitites[foodId];
      return updatedQuantitites;
    });
  };

  const loadCartData = async (token) => {
    const items = await getCartData(token);
    setQuantities(items);
  };

  const contextValue = {
    foodList,
    increaseQty,
    decreaseQty,
    quantities,
    removeFromCart,
    token,
    setToken,
    setQuantities,
    loadCartData,
    // ADDED: expose loading/error flags to consumers
    loadingFoods,
    foodsError,
  };

  useEffect(() => {
    async function loadData() {
      // ADDED: indicate loading started
      setLoadingFoods(true);
      try {
        // ADDED: try a quick wake/ping to API root to wake sleeping hosts (short timeout)
        try {
          const apiRoot = (import.meta.env.VITE_API_URL || "").replace(/\/api$/, "");
          if (apiRoot) {
            // send a short GET to wake the server; ignore result
            await axios.get(apiRoot, { timeout: 3000 }).catch(() => {});
          }
        } catch (wakeErr) {
          // ignore wake errors
        }
        const data = await fetchFoodList();
        setFoodList(data);
        // ADDED: clear previous errors on success
        setFoodsError(null);
      } catch (error) {
        console.error("Failed to load foods:", error);
        // ADDED: record error message
        setFoodsError(error?.message || "Failed to load foods");
      } finally {
        // ADDED: stop loading regardless of success/failure
        setLoadingFoods(false);
      }

      // preserve existing token/cart loading behaviour
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
        await loadCartData(localStorage.getItem("token"));
      }
    }
    loadData();
  }, []);

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
