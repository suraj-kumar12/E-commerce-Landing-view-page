import React, { createContext, useEffect, useState } from "react";
import Header from "./components/Header";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ProductListing from "./pages/ProductListing";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import ProductZoom from "./components/ProductZoom";
import { IoClose, IoCloseOutline } from "react-icons/io5";
import ProductDetailsComponent from "./components/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CartPage from "./pages/Cart";
import Verify from "./pages/Verify";
import toast, { Toaster } from "react-hot-toast";
import ForgotPassword from "./pages/ForgotPassword";
import Checkout from "./pages/Checkout";
import MyAccount from "./pages/MyAccount";
import MyList from "./pages/MyList";
import Orders from "./pages/Orders";
import { fetchDataFromApi, postData } from "./utils/api";
import { Address } from "./pages/MyAccount/address";
import SearchPage from "./pages/Search";

const MyContext = createContext();

const App = () => {
  const [addressId, setAddressId] = useState("");
  const [addressMode, setAddressMode] = useState("add");
  const [openCartPanel, setOpenCartPanel] = useState(false);
  const [openAddressPanel, setOpenAddressPanel] = useState(false);
  const [fullWidth, setFullWidth] = React.useState(true);
  const [maxWidth, setMaxWidth] = useState("lg");
  const [isLogin, setIsLogin] = useState(false);
  const [userData, setUserData] = useState(null);
  const [catData, setCatData] = useState([]);
  const [cartData, setCartData] = useState([]);
  const [myListData, setMyListData] = useState([]);
  const [searchData, setSearchData] = useState([])
  const [openProductDetailsModal, setOpenProductDetailsModal] = useState({
    open: false,
    item: {},
  });

  const toggleCartPanel = (newOpen) => () => {
    setOpenCartPanel(newOpen);
  };

  const toggleAddressPanel = (newOpen) => () => {
    setOpenAddressPanel(newOpen);
    setAddressMode("add");
  };

  const handleOpenProductDetailsModal = (status, item) => {
    setOpenProductDetailsModal({
      open: status,
      item: item,
    });
  };

  const handleCloseProductDetailsModal = () => {
    setOpenProductDetailsModal({
      open: false,
      item: {},
    });
  };

  useEffect(() => {
    const token = localStorage.getItem("accesstoken");

    if (token !== null && token !== undefined && token !== "") {
      // setIsLogin(true);

      getUserDeatails();
      getCartItems();
      getMyListData();
    } else {
      setIsLogin(false);
    }
  }, [isLogin]);

  const getUserDeatails = () => {
    fetchDataFromApi("/api/user/user-details").then((res) => {
      console.log(res);
      if (res?.error === false) {
        setIsLogin(true);
        setUserData(res.data);
      }

      if (res?.error === true) {
        if (res?.message === "you have not login") {
          localStorage.removeItem("accesstoken");
          localStorage.removeItem("refreshtoken");
          openAlertBox("error", "Your session is closed please login again");
          setIsLogin(false);
          window.location.href = "/login";
        }
      }
    });
  };

  const openAlertBox = (status, msg) => {
    if (status === "success") {
      toast.success(msg);
    }
    if (status === "error") {
      toast.error(msg);
    }
  };

  // >>>>>>>>>>>>>>>navigation category >>>>>>>>>>>>>>>>>>>>>>>
  useEffect(() => {
    fetchDataFromApi("/api/category").then((res) => {
      setCatData(res?.data);
    });
  }, []);

  const addToCart = (product, userId, quantity, size) => {
    if (userId === undefined || userId === null) {
      openAlertBox("error", "Please login first to add item to cart");
      return false;
    }

    const data = {
      productTitle: product?.name,
      image: product?.image,
      rating: product?.rating,
      price: product?.price,
      oldPrice: product?.oldPrice,
      discount: product?.discount,
      quantity: quantity,
      subTotal: parseInt(product?.price * quantity),
      productId: product?._id,
      countInStock: product?.countInStock,
      userId: userId,
      brand: product?.brand,
      size: product?.size,
      weight: product?.weight,
      ram: product?.ram,
    };

    postData("/api/cart/add", data).then((res) => {
      console.log(res);
      if (res?.error === false) {
        openAlertBox("success", res?.message);

        getCartItems();
      } else {
        openAlertBox("error", res?.message);
      }
    });
  };

  const getCartItems = () => {
    fetchDataFromApi(`/api/cart/get`).then((res) => {
      if (res?.error === false) {
        setCartData(res?.data);
      }
    });
  };

  const getMyListData = () => {
    fetchDataFromApi("/api/mylist").then((res) => {
      if (res?.error === false) {
        setMyListData(res?.data);
      }
    });
  };

  const values = {
    handleCloseProductDetailsModal,
    maxWidth,
    setMaxWidth,
    fullWidth,
    setFullWidth,
    openProductDetailsModal,
    setOpenProductDetailsModal,
    handleOpenProductDetailsModal,
    setOpenCartPanel,
    openCartPanel,
    toggleCartPanel,
    setOpenAddressPanel,
    openAddressPanel,
    toggleAddressPanel,
    openAlertBox,
    isLogin,
    setIsLogin,
    setUserData,
    userData,
    catData,
    setCatData,
    addToCart,
    setCartData,
    cartData,
    getCartItems,
    // handleAddToMyList,
    myListData,
    setMyListData,
    getMyListData,
    getUserDeatails,
    addressMode,
    setAddressMode,
    addressId,
    setAddressId,
    searchData,
    setSearchData,
  };

  return (
    <>
      <BrowserRouter>
        <MyContext.Provider value={values}>
          <Header />
          <Routes>
            <Route path={"/"} exact={true} element={<Home />} />
            <Route
              path="/productlisting"
              exact={true}
              element={<ProductListing />}
            ></Route>
            <Route
              path="/product/:id"
              exact={true}
              element={<ProductDetails />}
            />

            <Route path="/login" exact={true} element={<Login />}></Route>
            <Route path="/register" exact={true} element={<Register />}></Route>
            <Route path="/cart" exact={true} element={<CartPage />}></Route>
            <Route path="/verify" exact={true} element={<Verify />}></Route>
            <Route path="/checkout" exact={true} element={<Checkout />}></Route>
            <Route path="/my-list" exact={true} element={<MyList />}></Route>
            <Route path="/my-orders" exact={true} element={<Orders />}></Route>
            <Route path="/address" exact={true} element={<Address />}></Route>
            <Route path="/search" exact={true} element={<SearchPage />}></Route>
            
            <Route
              path="/my-account"
              exact={true}
              element={<MyAccount />}
            ></Route>
            <Route
              path="/forgot-password"
              exact={true}
              element={<ForgotPassword />}
            ></Route>
          </Routes>
          <Footer></Footer>
        </MyContext.Provider>
      </BrowserRouter>

      <Toaster />
    </>
  );
};

export default App;

export { MyContext };
