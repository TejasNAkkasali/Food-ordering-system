import React from "react";
import { useSelector } from "react-redux";
import "./css/count.css";

const CountRestaurant = () => {
  const {
    count,
    pureVegRestaurantsCount,
    loading,
    error,
  } = useSelector((state) => state.restaurants);

  return (
    <div className="count-container">
      <h2>Total Restaurants: {count}</h2>
      <h2>Pure Veg Restaurants: {pureVegRestaurantsCount}</h2>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
    </div>
  );
};

export default CountRestaurant;