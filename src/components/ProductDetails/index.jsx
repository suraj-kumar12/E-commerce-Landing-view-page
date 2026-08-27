import { Button, Rating } from "@mui/material";
import React, { useContext, useState } from "react";
import QtyBox from "../QtyBox";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { IoIosGitCompare } from "react-icons/io";
import { MyContext } from "../../App";
import CircularProgress from "@mui/material/CircularProgress";
import { postData } from "../../utils/api";

const ProductDetailsComponent = (props) => {
  const [productActionIndex, setProductActionIndex] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedTabName, setSelectedTabName] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [tabError, setTabError] = useState(false);

  const context = useContext(MyContext);

  const handleSelectQty = (qty) => {
    setQuantity(qty);
  };

  const addToCart = (product, userId, qty) => {
    console.log(userId);
    if (userId === undefined || userId === null) {
      context?.openAlertBox("error", "Please login first to add item to cart");
      return false;
    }

    const productItem = {
      productTitle: product?.name,
      image: product?.images?.[0],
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

      // FIXED: send string, not array
      size: props?.item?.size?.length > 0 ? selectedTabName : "",
      weight: props?.item?.productWeight?.length > 0 ? selectedTabName : "",
      ram: props?.item?.productRam?.length > 0 ? selectedTabName : "",
    };

    setTabError(false);
    // setIsLoading(true);

    if (
      props?.item?.size?.length !== 0 ||
      props?.item?.productWeight?.length !== 0 ||
      props?.item?.productRam?.length
    ) {
      if (selectedTabName !== null) {
        setIsLoading(true);
        postData("/api/cart/add", productItem).then((res) => {
          if (res?.error === false) {
            context?.openAlertBox("success", res?.message);
            setTimeout(() => {
              setIsLoading(false);
              context?.getCartItems();
            }, 1000);
          } else {
            setIsLoading(true);
            context?.openAlertBox("error", res?.message);
            setTimeout(() => {
              setIsLoading(false);
              // context?.getCartItems();
            }, 1000);
          }
        });
      } else {
        setTabError(true);
      }
    } else {
      setIsLoading(true);
      postData("/api/cart/add", productItem).then((res) => {
        if (res?.error === false) {
          context?.openAlertBox("success", res?.message);
          setTimeout(() => {
            setIsLoading(false);
            context?.getCartItems();
          }, 1000);
        } else {
          context?.openAlertBox("error", res?.message);
          setTimeout(() => {
            setIsLoading(false);
            // context?.getCartItems();
          }, 1000);
        }
      });
    }
  };

  const handleClickActiveTab = (index, name) => {
    setProductActionIndex(index);
    setSelectedTabName(name);
  };

  return (
    <>
      <h1 className="text-[24px] font-[600] mb-2">{props?.item?.name}</h1>
      <div className="flex items-center gap-3">
        <span className="text-gray-400 text-[13px]">
          Brands:
          <span className="text-black font-[500] opacity-75">
            {props?.item?.brand}
          </span>
        </span>
        <Rating
          name="half-rating"
          defaultValue={2.5}
          precision={0.5}
          readOnly
        />
        <span
          className="text-[13px] cursor-pointer"
          onClick={props?.gotoReviews}
        >
          Review ({props?.reviewCount})
        </span>
      </div>

      <div className="flex items-center gap-4 mt-4">
        <span className="oldPrice line-through text-gray-500 text-[20px]">
          &#8377;{props?.item?.oldPrice}
        </span>
        <span className="oldPrice text-primary-500 font-bold text-[20px]">
          &#8377; {props?.item?.price}
        </span>

        <span className="text-[14px]">
          Available In Stock:
          <span className="text-green-600 font-bold text-[14px]">
            {props?.item?.countInStock}
          </span>
        </span>
      </div>

      <p className="mt-3 pr-10 mb-5">{props?.item?.description}</p>

      {props?.item?.productRam?.length !== 0 && (
        <div className="flex items-center gap-3 py-4">
          <span className="text-[16px]">RAM:</span>
          <div className="flex items-center gap-2">
            {props?.item?.productRam?.map((item, index) => {
              return (
                <Button
                  className={`!min-w-[40px] height-[30px] base-border ${
                    productActionIndex === index
                      ? "!bg-primary-500 !text-white"
                      : ""
                  } ${tabError === true && "error"}`}
                  onClick={() => handleClickActiveTab(index, item)}
                >
                  {item}
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {props?.item?.size?.length !== 0 && (
        <div className="flex items-center gap-3 py-4">
          <span className="text-[16px]">SIZE:</span>
          <div className="flex items-center gap-2">
            {props?.item?.size?.map((item, index) => {
              return (
                <Button
                  className={`!min-w-[40px] height-[30px] base-border ${
                    productActionIndex === index
                      ? "!bg-primary-500 !text-white"
                      : ""
                  } ${tabError === true && "error"}`}
                  onClick={() => handleClickActiveTab(index, item)}
                >
                  {item}
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {props?.item?.productWeight?.length !== 0 && (
        <div className="flex items-center gap-3 py-4">
          <span className="text-[16px]">WEIGHT:</span>
          <div className="flex items-center gap-2">
            {props?.item?.productWeight?.map((item, index) => {
              return (
                <Button
                  className={`!min-w-[40px] height-[30px] base-border ${
                    productActionIndex === index
                      ? "!bg-primary-500 !text-white"
                      : ""
                  } ${tabError === true && "error"}`}
                  onClick={() => handleClickActiveTab(index, item)}
                >
                  {item}
                </Button>
              );
            })}
          </div>
        </div>
      )}

      <p className="text-[14px] mt-5 text-[#000]">
        Free Shipping (Est. Delivery Time 2-3 Days)
      </p>

      <div className="flex items-center gap-4 py-4">
        <div className="qtyBoxWrapper w-[70px]">
          <QtyBox handleSelectQty={handleSelectQty} />
        </div>

        <Button
          className="btn-org flex gap-2 !min-w-[150px]"
          onClick={() =>
            addToCart(props?.item, context?.userData?._id, quantity)
          }
        >
          {isLoading === true ? (
            <CircularProgress color="inherit" />
          ) : (
            <>
              <MdOutlineShoppingCart className="text-[22px]" /> Add to Cart
            </>
          )}
        </Button>
      </div>
      <div className="flex items-center gap-4 mt-6">
        <span className="flex items-center gap-2 text-[15px] font-[500] link cursor-pointer">
          <FaRegHeart />
          Add to Wishlist
        </span>

        <span className="flex items-center gap-2 text-[15px] font-[500] link cursor-pointer">
          <IoIosGitCompare />
          Add to Compare
        </span>
      </div>
    </>
  );
};

export default ProductDetailsComponent;
