import { Button } from "@mui/material";
import React, { useContext } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { Link } from "react-router-dom";
import { MyContext } from "../../App";
import { deleteData } from "../../utils/api";

const CartPanel = () => {
  const context = useContext(MyContext);

  const removeItem = (cartItemId) => {
    deleteData(`/api/cart/delete-cart-item/${cartItemId}`).then((res) => {
      if (res?.error === false) {
        context?.openAlertBox("success", res?.message);
        context?.getCartItems();
      } else {
        context?.openAlertBox("error", res?.message);
      }
    });
  };
  return (
    <>
      <div className="scroll w-full max-h-[300px] overflow-y-scroll overflow-x-hidden py-3 px-4">
        {context?.cartData?.map((cart, index) => {
          return (
            <div className="cartItem w-full flex items-center gap-4 border-b border-[rgba(0,0,0,0.1)] pb-4" key={index}>
              <div className="img w-[25%] overflow-hidden h-[80px] rounded-md">
                <Link to={`/product/${cart?._id}`} className="block group">
                  <img
                    src={cart?.image}
                    alt=""
                    className="w-full group-hover:scale-105 transition-all"
                  />
                </Link>
              </div>

              <div className="info w-[75%] pr-5 relative pt-3">
                <h4 className="text-[14px] font-[500]">
                  <Link
                    to={`/product/${cart?._id}`}
                    className="link transition-all"
                  >
                    {cart?.productTitle}
                  </Link>
                </h4>
                <p className="flex items-center gap-5">
                  <span>
                    Qty: <span>{cart?.quantity}</span>
                  </span>
                  <span className="text-primary-500 font-bold">
                    Price: &#8377; {(cart?.price * cart?.quantity)?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}
                  </span>
                </p>

                <MdDeleteOutline
                  className="absolute top-[10px] right-[10px] text-[20px] link transition-all"
                  onClick={() => removeItem(cart?._id)}
                />
              </div>
            </div>
          );
        })}
      </div>
      <br />

      <div className="bottomsec absolute bottom-[10px] w-full pr-5 left-[10px]">
        <div className="bottomInfo py-3 px-4 w-full border-t border-[rgba(0,0,0,0.1)] flex justify-between items-center flex-col">
          <div className="w-full flex justify-between items-center">
            <span className="text-[14px] font-[600]">
              {context?.cartData?.length} Item
            </span>
            <span className="text-primary-500 font-bold">
              
              {context?.cartData?.reduce(
                (acc, item) => acc + item.price * item.quantity,
                0
              )?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}
            </span>
          </div>
        </div>

        <div className="bottomInfo py-3 px-4 w-full border-t border-[rgba(0,0,0,0.1)] flex justify-between items-center flex-col">
          <div className="w-full flex justify-between items-center">
            <span className="text-[14px] font-[600]">Total (tax excl.)</span>
            <span className="text-primary-500 font-bold">
            
              {context?.cartData?.reduce(
                (cur, item) => cur + item?.price * item?.quantity,
                0
              )?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}
            </span>
          </div>

          <br />

          <div className="flex items-center justify-between w-full gap-5">
            <Link to={"/cart"} className="w-[50%] d-block">
              <Button
                className="btn-org btn-lg w-full"
                onClick={context.toggleCartPanel(false)}
              >
                View Cart
              </Button>
            </Link>
            <Link to={"/checkout"} className="w-[50%] d-block">
              <Button className="btn-org btn-border btn-lg w-full" onClick={context.toggleCartPanel(false)}>
                Checkout
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPanel;
