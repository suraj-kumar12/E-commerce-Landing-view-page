import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Rating from "@mui/material/Rating";
import { FaHeart, FaPlus, FaRegHeart } from "react-icons/fa";
import { MdOutlineShoppingCart, MdZoomOutMap } from "react-icons/md";
import { IoIosGitCompare } from "react-icons/io";
import Tooltip from "@mui/material/Tooltip";
import "./style.css";
import { Button } from "@mui/material";
import { MyContext } from "../../App";
import { FaMinus } from "react-icons/fa";
import { deleteData, editData, postData } from "../../utils/api";
import CircularProgress from "@mui/material/CircularProgress";
import { IoClose } from "react-icons/io5";

const ProductItem = (props) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [isAddedInMyList, setIsAddedInMyList] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [isShowTabs, setIsShowTabs] = useState(false);
  const [selectedTabName, setSelectedTabName] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const context = useContext(MyContext);

  const addToCart = (product, userId, qty) => {
    const productItem = {
      _id: product?._id,
      name: product?.name,
      image: product?.images[0],
      rating: product?.rating,
      price: product?.price,
      oldPrice: product?.oldPrice,
      discount: product?.discount,
      quantity: quantity,
      subTotal: parseInt(product?.price * quantity),
      productId: product?.productId,
      countInStock: product?.countInStock,
      userId: userId,
      brand: product?.brand,
      size: props?.item?.size?.length !== 0 ? selectedTabName : "",
      weight: props?.item?.productWeight?.length !== 0 ? selectedTabName : "",
      ram: props?.item?.productRam?.length !== 0 ? selectedTabName : "",
    };

    setIsLoading(true);

    if (
      props?.item?.size?.length !== 0 ||
      props?.item?.productRam?.length !== 0 ||
      props?.item?.productWeight?.length !== 0
    ) {
      setIsShowTabs(true);
    } else {
      context?.addToCart(productItem, userId, qty);
      setIsAdded(true);
      setIsShowTabs(false);
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    }

    if (activeTab !== null) {
      context?.addToCart(productItem, userId, qty);
      setIsAdded(true);
      setIsShowTabs(false);
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  };

  useEffect(() => {
    const item = context?.cartData?.filter((cartItem) =>
      cartItem.productId.includes(props?.item?._id)
    );

    const myListItem = context?.myListData?.filter((item) =>
      item.productId.includes(props?.item?._id)
    );

    if (item?.length > 0) {
      setCartItems(item);
      setQuantity(item[0]?.quantity);
      setIsAdded(true);
    } else {
      setQuantity(1);
    }

    if (myListItem?.length !== 0) {
      setIsAddedInMyList(true);
    } else {
      setIsAddedInMyList(false);
    }
  }, [context?.cartData]);

  const minusQty = () => {
    if (quantity !== 1 && quantity > 1) {
      setQuantity(quantity - 1);
    } else {
      setQuantity(1);
    }

    if (quantity === 1) {
      deleteData(`/api/cart/delete-cart-item/${cartItems[0]?._id}`).then(
        (res) => {
          if (res?.error === false) {
            setIsAdded(false);
            context?.openAlertBox("success", res?.message);
            context?.getCartItems();
            setActiveTab(null);
          }
        }
      );
    } else {
      const obj = {
        _id: cartItems[0]?._id,
        qty: quantity - 1,
        subTotal: (quantity - 1) * props?.item?.price,
      };

      editData(`/api/cart/update-qty`, obj).then((res) => {
        if (res?.data?.error === false) {
          context?.openAlertBox("success", res?.data?.message);
          context?.getCartItems();
        } else {
          context?.openAlertBox("error", res?.data?.message);
        }
      });
    }
  };

  const addQty = () => {
    setQuantity(quantity + 1);

    const obj = {
      _id: cartItems[0]?._id,
      qty: quantity + 1,
      subTotal: (quantity + 1) * props?.item?.price,
    };

    editData(`/api/cart/update-qty`, obj).then((res) => {
      if (res?.data?.error === false) {
        context?.openAlertBox("success", res?.data?.message);
        context?.getCartItems();
      } else {
        context?.openAlertBox("error", res?.data?.message);
      }
    });
  };

  const handleClickActiveTab = (index, name) => {
    setActiveTab(index);
    setSelectedTabName(name);
  };

  const handleAddToMyList = (item) => {
    if (context?.userData === null) {
      openAlertBox("error", "You are not login Please login first");
      return false;
    } else {
      const obj = {
        productId: item?._id,
        userId: context?.userData?.id,
        productTitle: item?.name,
        image: item?.images[0],
        rating: item?.rating,
        price: item?.price,
        oldPrice: item?.oldPrice,
        brand: item?.brand,
        discount: item?.discount,
      };

      postData("/api/mylist/add", obj).then((res) => {
        if (res?.error === false) {
          context?.openAlertBox("success", res?.message);
          setIsAddedInMyList(true);
          context?.getMyListData();
        } else {
          context?.openAlertBox("error", res?.message);
        }
      });
    }
  };

  return (
    <div className="productItem rounded-md overflow-hidden border border-black/10 shadow-lg">
      <div className="group imgWrapper w-[100%] h-[250px] overflow-hidden rounded-md relative">
        <Link to={`/product/${props?.item?._id}`}>
          <img src={props?.item.images[0]} className="w-full" />

          <img
            src={props?.item?.images[1]}
            alt=""
            className="w-full transition-all duration-700 group-hover:scale-105 absolute top-0 left-0 opacity-0 group-hover:opacity-100"
          />
        </Link>

        {isShowTabs === true && (
          <div className="flex items-center justify-center gap-2 absolute top-0 left-0 z-40 w-full h-full bg-[rgba(0,0,0,0.7)]  transition-all duration-300">
            <Button
              className="!absolute top-[10px] right-[10px] !z-50 !w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-primary-500 hover:!bg-amber-50"
              onClick={() => setIsShowTabs(false)}
            >
              <IoClose className="text-white text-[25px] hover:!text-primary-500" />
            </Button>

            {/* size .....................  */}
            {props?.item?.size?.length !== 0 &&
              props?.item?.size?.map((size, index) => {
                return (
                  <span
                    key={index}
                    className={`flex items-center justify-center p-1 bg-[rgba(255,255,255,0.8)] w-[25px] h-[25px] min-w-[45px] rounded-sm cursor-pointer hover:bg-white  ${
                      activeTab === index && "bg-primary-500 text-white"
                    }`}
                    onClick={() => handleClickActiveTab(index, size)}
                  >
                    {size}
                  </span>
                );
              })}
            {/* ram ..............  */}
            {props?.item?.productRam?.length !== 0 &&
              props?.item?.productRam?.map((ram, index) => {
                return (
                  <span
                    key={index}
                    className={`flex items-center justify-center p-1 bg-[rgba(255,255,255,0.8)] w-[25px] h-[25px] min-w-[45px] rounded-sm cursor-pointer hover:bg-white  ${
                      activeTab === index && "bg-primary-500 text-white"
                    }`}
                    onClick={() => handleClickActiveTab(index, ram)}
                  >
                    {ram}
                  </span>
                );
              })}
            {/* product weight ..............  */}
            {props?.item?.productWeight?.length !== 0 &&
              props?.item?.productWeight?.map((weight, index) => {
                return (
                  <span
                    key={index}
                    className={`flex items-center justify-center p-1 bg-[rgba(255,255,255,0.8)] w-[25px] h-[25px] min-w-[45px] rounded-sm cursor-pointer hover:bg-white  ${
                      activeTab === index && "bg-primary-500 text-white"
                    }`}
                    onClick={() => handleClickActiveTab(index, weight)}
                  >
                    {weight}
                  </span>
                );
              })}
          </div>
        )}

        <span className="discount flex items-center absolute top-[10px] left-[10px] z-50 bg-primary-500 text-white rounded-lg p-1 text-[12px] font-[500]">
          {props?.item?.discount}%
        </span>

        <div className="actions absolute flex items-center opacity-0 group-hover:opacity-100 top-[-200px] right-[-40px] flex-col gap-4 w-[150px] transition-all duration-300 group-hover:top-[15px]">
          <Tooltip title="Add" placement="left-end">
            <Button
              className="!w-[35px] !h-[35px] !min-w-[35px] !bg-white text-white !rounded-full overflow-hidden hover:!bg-primary-500 hover:!text-white group"
              onClick={() =>
                context.handleOpenProductDetailsModal(true, props?.item)
              }
            >
              <MdZoomOutMap className="text-[18px] text-black hover:text-white transition-colors" />
            </Button>
          </Tooltip>

          <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-white text-white !rounded-full overflow-hidden hover:!bg-primary-500 hover:!text-white group">
            <IoIosGitCompare className="text-[18px] text-black hover:text-white transition-colors" />
          </Button>
          <Button
            className="!w-[35px] !h-[35px] !min-w-[35px] !bg-white text-white !rounded-full overflow-hidden hover:!bg-primary-500 hover:!text-white group"
            onClick={() => handleAddToMyList(props?.item)}
          >
            {isAddedInMyList === true ? (
              <FaHeart className="text-[18px] !text-primary-500 hover:text-white transition-colors" />
            ) : (
              <FaRegHeart className="text-[18px] text-black hover:text-white transition-colors" />
            )}

            {/* <FaRegHeart className="text-[18px] text-black hover:text-white transition-colors" /> */}
          </Button>
        </div>
      </div>

      <div className="info p-3 bg-[#f1f1f1] py-5 relative pb-[50px] h-[190px]">
        <h6 className="text-[13px] !font-[400]">
          <span className="link transition-all">{props?.item?.brand}</span>
        </h6>
        <h3 className="text-[14px] title mt-1 font-[500] text-[rgba(0,0,0,0.9)] mb-1">
          <Link
            to={`/product/${props?.item?._id}`}
            className="link transition-all"
          >
            {props?.item?.name?.substr(0, 20) + "..."}
          </Link>
        </h3>
        <Rating
          name="half-rating"
          defaultValue={props?.item?.rating}
          precision={0.5}
          size="small"
          readOnly
        />

        <div className="flex items-center gap-4">
          <span className="oldPrice line-through text-gray-500">
            &#8377;{props?.item?.oldPrice}
          </span>
          <span className="oldPrice text-primary-500 font-bold">
            &#8377;{props?.item?.price}
          </span>
        </div>

        <div className="!absolute bottom-[15px] left-0 pl-3 pr-3 w-full">
          {isAdded === false ? (
            <Button
              className="btn-org btn-border flex w-full btn-sm gap-2"
              size="small"
              onClick={() =>
                addToCart(props?.item, context?.userData?._id, quantity)
              }
            >
              <>
                <MdOutlineShoppingCart className="text-[18px]" />
                Add to Cart
              </>
            </Button>
          ) : (
            <>
              {isLoading ? (
                <Button
                  className="btn-org btn-border flex w-full btn-sm gap-2"
                  size="small"
                >
                  <CircularProgress size={20} />
                </Button>
              ) : (
                <div className="flex items-center justify-between overflow-hidden rounded-full border border-[rgba(0,0,0,0.1)]">
                  <Button
                    className="!w-[35px] !h-[35px] rounded-none !bg-amber-400 !min-w-[35px]"
                    onClick={minusQty}
                  >
                    <FaMinus className="text-[rgba(0,0,0,0.7)]" />
                  </Button>

                  <span>{quantity}</span>

                  <Button
                    className="!w-[35px] !h-[35px] rounded-none !min-w-[35px] !bg-[rgba(104,11,143,0.7)]"
                    onClick={addQty}
                  >
                    <FaPlus className="text-amber-400" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
