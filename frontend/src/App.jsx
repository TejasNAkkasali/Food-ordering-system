import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';

import Home from "./Components/Home";
import { loadUser } from "./redux/actions/userActions";
import Header from "./Components/layout/Header";
import Footer from "./Components/layout/footer";
import Menu from "./Components/Menu";

import Login from "./Components/user/Login";
import Register from "./Components/user/Register";
import Profile from "./Components/user/Profile";
import UpdateProfile from "./Components/user/UpdateProfile";
import ForgotPassword from "./Components/user/ForgotPassword";
import NewPassword from "./Components/user/NewPassword";

import Cart from "./Components/cart/Cart";
import OrderSuccess from "./Components/cart/OrderSuccess";
import ListOrders from "./Components/order/ListOrders";
import OrderDetails from "./Components/order/OrderDetails";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <>
      <ToastContainer />
      <Router>
        <div className="App">

          <Header />

          <div className="container container-fluids">
            <Routes>

              {/* HOME */}
              <Route path="/" element={<Home />} />
              <Route path="/search/:keyword" element={<Home />} />
              <Route path="/restaurant/:id/menus" element={<Menu />} />

              {/* AUTH (FIXED ✅) */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/update" element={<UpdateProfile />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<NewPassword />} />

              {/* CART */}
              <Route path="/cart" element={<Cart />} />

              {/* ORDERS */}
              <Route path="/success" element={<OrderSuccess />} />
              <Route path="/orders" element={<ListOrders />} />
              <Route path="/orders/:id" element={<OrderDetails />} />

            </Routes>
          </div>

          <Footer />

        </div>
      </Router>
    </>
  );
}

export default App;