import React, { useContext, useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";
import { IoBagCheckOutline } from "react-icons/io5";
import { MyContext } from "../../App";
import { IoMdAdd } from "react-icons/io";
import Radio from "@mui/material/Radio";
import { deleteData, fetchDataFromApi, postData } from "../../utils/api";
import { useNavigate } from "react-router-dom";

const VITE_APP_RAZORPAY_KEY_ID = import.meta.env.VITE_APP_RAZORPAY_KEY_ID;
const VITE_APP_RAZORPAY_KEY_SECRET = import.meta.env.VITE_APP_RAZORPAY_KEY_SECRET;

const Checkout = () => {
  const [userData, setUserData] = useState(null);
  const [isChecked, setIsChecked] = useState(0);
  const [totalAmount, setTotalAmount] = useState();
  const [selectedAddress, setSelectedAddress] = useState("");
  const [isCheckedAddress, setIsCheckedAddress] = useState(false);
  const context = useContext(MyContext);
  const navigate = useNavigate();

  useEffect(() => {
    setUserData(context?.userData);
    setSelectedAddress(context?.userData?.address_details[0]?._id || "");
     fetchDataFromApi("/api/order/order-list").then((res) => {
      console.log("order-list", res)
     })


  }, [context?.userData, userData]);

    


  useEffect(() => {
    setTotalAmount(
      context?.cartData?.length !== 0 ? 
      context?.cartData?.map(item => item.price * item.quantity).reduce((a, b) => a + b) : 0
    )?.toLocaleString("en-US", { style: "currency", currency: "INR" });

    // localStorage.setItem("totalAmount", context?.cartData?.length !== 0 ? context?.cartData?.map(item => item.price * item.quantity).reduce((a, b) => a + b) : 0)?.toLocaleString("en-US", { style: "currency", currency: "INR" });
  }, [context?.cartData]);

  const editAddress = (id) => {
    context?.setAddressMode("edit");
    context?.toggleAddressPanel(true);
    context?.setOpenAddressPanel(true);
    context?.setAddressId(id);
  };

  const handleChange = (e, index) => {
    if (e.target.checked) {
      setIsChecked(index);
      setSelectedAddress(e.target.value)
    }
  };

const checkout = (e) => {
  e.preventDefault();


  if (!totalAmount || totalAmount <= 0) {
    context.openAlertBox("error", "Cart is empty");
    return;
  }

  
if(userData?.address_details?.length !== 0){
    const options = {
    key: VITE_APP_RAZORPAY_KEY_ID,
    amount: totalAmount * 100, // ✅ correct
    currency: "INR",
    name: "symphonims Pvt Ltd",
    description: "Order Payment",

    handler: function (response) {
      const user = context?.userData;

      const payLoad = {
        userId: user?._id,
        products: context?.cartData,
        paymentId: response.razorpay_payment_id,
        payment_status: "paid",
        delivery_address: selectedAddress,
        totalAmt: totalAmount,
        date: new Date().toISOString(),
      };

      
      postData("/api/order/create", payLoad).then((res) => {
        if (res?.success) {
          context.openAlertBox("success", res?.message);

          deleteData(`/api/cart/emptyCart/${user?._id}`).then(() => {
            context?.getCartItems();
            navigate("/");
          });
        } else {
          context.openAlertBox("error", res?.message);
        }
      });
    },

    theme: {
      color: "#ff5252",
    },
  };

  const pay = new window.Razorpay(options);
  pay.open();
}else {
  context.openAlertBox("error", "Please Add an address");
}

};

// ...... cash on delivery ......... 
const cashOnDelivery = (e) => {
  e.preventDefault();

  const user = context?.userData;
if(user?.address_details?.length !== 0){
   const payLoad = {
    userId: user?._id,
    products: context?.cartData,
    payment_status: "pending",
    delivery_address: selectedAddress,
    totalAmt: totalAmount,
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
  };

  postData("/api/order/create", payLoad).then((res) => {
    if (res?.success) {
      context.openAlertBox("success", res?.message);
      deleteData(`/api/cart/emptyCart/${user?._id}`).then(() => {
        context?.getCartItems();
        navigate("/");
      });
    } else {
      context.openAlertBox("error", res?.message);
    }
  });
}else {
  context.openAlertBox("error", "Please Add an address");
}
 
};

  return (
    <section className="py-10">
      <form onSubmit={checkout}>
      <div className="w-[70%] m-auto flex gap-5">
        {/* ......... lEFT .........  */}
        <div className="leftCol w-[60%]">
          <div className="card bg-white shadow-md p-5 rounded-md w-full">
            <div className="flex items-center justify-between">
              <h4>Select Delivery Address</h4>
              <Button
                variant="outlined"
                onClick={() => {
                  context?.setOpenAddressPanel(true);
                  context?.setAddressMode("add");
                }}
              >
                <IoMdAdd />
                ADD NEW ADDRESS
              </Button>
            </div>
            <br />
            <div className="flex flex-col gap-4">
              {context?.userData?.address_details?.length !== 0 ?
                context?.userData?.address_details?.map((item, index) => {
                  return (
                    <label
                      className={`flex gap-3 p-4 border border-[rgba(0,0,0,0.1)] rounded-md ${isChecked === index && 'bg-[#f1dede]'}`}
                      key={index}
                    >
                      <div>
                        <Radio
                          size="small"
                           checked={isChecked === index}
                           value={item?._id}
                          onChange={(e) => handleChange(e, index)}
                        />
                      </div>

                      <div className="info">
                        <span className="inline-block p-1 text-[13px] font-[500] bg-[#f1f1f1] rounded-md shadow-md">
                          {item?.addressType}
                        </span>
                        <h4>{context?.userData?.name}</h4>

                        <p className="!mt-0 !mb-0">
                          {item?.address_line1 +
                            " " +
                            item?.landmark +
                            " " +
                            item?.city +
                            " " +
                            item?.state +
                            " " +
                            item?.country + " " + userData?.mobile}
                        </p>
                        <p className="!mt-0 !mb-0">{item?.mobile}</p>
                      </div>
                      <div className="ml-auto">
                        <Button
                          variant="text"
                          className="btn-sm"
                          onClick={() => editAddress(item?._id)}
                        >
                          Edit
                        </Button>
                      </div>
                    </label>
                  );
                })
                :

                <>
                <div className="flex items-center justify-between flex-col mt-4">
                  <img src="/relocation.png" alt="" width={"80px"}/>
                  <h2 className="text-center">No addres found in your account</h2>
                  <p className="!mt-0">Add a delivery address</p>
                  <Button className="btn-org btn-sm">Add Address</Button>
                  </div>
                </>
                }
            </div>
          </div>
        </div>

        {/* RIGHT ........  */}

        <div className="rightCol w-[40%]">
          <div className="card shadow-md bg-white p-5 rounded-md">
            <h2 className="mb-4">Your Order</h2>
            <div className="flex items-center justify-between py-3 border-t border-b border-[rgba(0,0,0,0.1)]">
              <span className="text-[14px] font-[600]">Product</span>
              <span className="text-[14px] font-[600]">Subtotal</span>
            </div>

            <div className="scroll max-h-[250px] overflow-y-scroll overflow-x-hidden pr-2">
              {context?.cartData?.length !== 0 &&
                context?.cartData?.map((item, index) => {
                  console.log(item);
                  return (
                    <>
                      <div
                        className="flex items-center justify-between py-2"
                        key={index}
                      >
                        <div className="part1 flex items-center gap-3">
                          <div className="img w-[60px] h-[60px] min-w-[60px] object-cover overflow-hidden rounded-md cursor-pointer group">
                            <img
                              src={item?.image}
                              alt=""
                              className="w-full group-hover:scale-105 transition-all"
                            />
                          </div>

                          <div className="info">
                            <h4>{item?.productTitle?.substr(0, 20) + "..."}</h4>
                            <span className="text-[13px]">
                              Qty : {item?.quantity}
                            </span>
                          </div>
                        </div>

                        <span className="text-[14px] font-[500]">
                          {(item?.price * item?.quantity)?.toLocaleString(
                            "en-US",
                            { style: "currency", currency: "INR" }
                          )}
                        </span>
                      </div>
                    </>
                  );
                })}
            </div>
<div className="flex items-center flex-col gap-3 mb-2">
            <Button className="btn-org btn-lg w-full flex gap-2 items-center" type="submit">
              <IoBagCheckOutline className="text-[20px]" />
              Checkout
            </Button>

            <Button className="btn-dark btn-lg w-full flex gap-2 items-center" type="button" onClick={cashOnDelivery}>
              <IoBagCheckOutline className="text-[20px]" />
              Cash on Delivery
            </Button>
            </div>
          </div>
        </div>
      </div>
      </form>
    </section>
  );
};

export default Checkout;
