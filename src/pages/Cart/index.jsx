import React, { useContext, useEffect, useState } from "react";
import { Button } from "@mui/material";
import { IoBagCheckOutline } from "react-icons/io5";
import CartItem from "./CartItem";
import { MyContext } from "../../App";
import { fetchDataFromApi } from "../../utils/api";
import { Link } from "react-router-dom";

const CartPage = () => {
  const [productSizeData, setProductSizeData] = useState([]);
  const [productRamsData, setProductRamsData] = useState([]);
  const [productWeightData, setProductWeightData] = useState([]);
  const context = useContext(MyContext);

  useEffect(() => {
    window.scrollTo(0, 0);

    fetchDataFromApi(`/api/product/productSize/get`).then((res) => {
      if (res?.error === false) {
        setProductSizeData(res?.data);
      }
    });

    fetchDataFromApi(`/api/product/productRams/get`).then((res) => {
      if (res?.error === false) {
        setProductRamsData(res?.data);
      }
    });

    fetchDataFromApi(`/api/product/productWeight/get`).then((res) => {
      if (res?.error === false) {
        setProductWeightData(res?.data);
      }
    });
  }, []);

  const selectedSize = (item) => {
    if (item?.size !== "") {
      return item?.size;
    }

    if (item?.weight !== "") {
      return item?.weight;
    }

    if (item?.ram !== "") {
      return item?.ram;
    }
  };

  return (
    <section className="section py-10 pb-10">
      <div className="container flex w-[80%] max-w-[80%] gap-5">
        <div className="leftPart w-[75%]">
          <div className="shadow-md rounded-md p-5 bg-white">
            <div className="py-2 px-3 border-b border-[rgba(0,0,0,0.1)]">
              <h2>Your Cart</h2>
              <p className="mt-0">
                There are <span>({context?.cartData?.length})</span> products in
                your cart
              </p>
            </div>

            {context?.cartData?.length !== 0 ? (
              context?.cartData?.map((item, index) => {
                return (
                  <CartItem
                    // selected={() => selectedSize(item)}
                    size={selectedSize(item)}
                    productSizeData={productSizeData}
                    productRamsData={productRamsData}
                    productWeightData={productWeightData}
                    qty={item?.quantity}
                    item={item}
                    key={index}
                  />
                );
              })
            ) : (
              <>
                <div className="flex justify-center items-center flex-col gap-5 py-20">
                  <img
                    src="/empty-cart.png"
                    alt="cart image"
                    className="w-[150px]"
                  />

                  <h4>Your Cart is currently empty</h4>
                  <Link to={"/"}>
                    <Button className="btn-org btn-sm">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="righPart w-[30%]">
          <div className="shadow-md rounded-md bg-white p-5 sticky top-[150px] z-50">
            <h3 className="pb-3">Cart Totals</h3>
            <hr />
            <p className="flex items-center justify-between">
              <span className="text-[14px] font-[500]">Subtotal</span>
              <span className="text-primary-500 font-bold">
                &#8377;
                {context?.cartData?.reduce(
                  (acc, item) => acc + item.price * item.quantity,
                  0
                )}
              </span>
            </p>

            <p className="flex items-center justify-between">
              <span className="text-[14px] font-[500]">Shipping</span>
              <span className="text-primary-500 font-bold">Free</span>
            </p>

            <p className="flex items-center justify-between">
              <span className="text-[14px] font-[500]">Estimate for</span>
              <span className="text-primary-500 font-bold">United Kingdom</span>
            </p>

            <p className="flex items-center justify-between">
              <span className="text-[14px] font-[500]">Total</span>
              <span className="text-primary-500 font-bold">
                &#8377;
                {context?.cartData?.reduce(
                  (acc, item) => acc + item.price * item.quantity,
                  0
                )}
              </span>
            </p>
            <br />

            <Button className="btn-org btn-lg w-full flex gap-2 items-center">
              <IoBagCheckOutline className="text-[20px]" />
              Checkout
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
