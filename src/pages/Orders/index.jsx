import React, { useEffect, useState } from "react";
import AccountSidebar from "../../components/AccountSidebar";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { Button } from "@mui/material";
import Badge from "../../components/Badge";
import { fetchDataFromApi } from "../../utils/api";

const Orders = () => {
  const [isOpenOrderProduct, setIsOpenProduct] = useState(null);
  const [orders, setOrders] = useState([]);

  const isShowOrderProduct = (index) => {
    if (isOpenOrderProduct === index) {
      setIsOpenProduct(null);
    } else {
      setIsOpenProduct(index);
    }
  };

  useEffect(() => {
    fetchDataFromApi("/api/order/order-list").then((res) => {
      setOrders(res?.data);
    });
  }, []);

  return (
    <section className="py-10 w-full">
      <div className="container flex gap-5">
        <div className="col1 w-[20%]">
          <AccountSidebar></AccountSidebar>
        </div>

        <div className="col2 w-[70%]">
          <div className="shadow-md rounded-md p-5 bg-white">
            <div className="py-2 px-3 border-b border-[rgba(0,0,0,0.1)]">
              <h2>My List</h2>
              <p className="mt-0">
                There are <span className="text-primary-500 font-bold">{orders?.length}</span>{" "}
                order
              </p>

              <div class="relative overflow-x-auto mt-5">
                <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                  <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                      <th scope="col" class="px-6 py-3">
                        &nbsp;
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Order Id
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Paymant Id
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Name
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Phone Number
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Address
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Pincode
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Total Amount
                      </th>

                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Email
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        User Id
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Order Status
                      </th>
                      <th scope="col" class="px-6 py-3 whitespace-nowrap">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      orders.length !== 0 && orders.map((order, index) => {
                        return (
                          <>
                                       <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                      <td className="px-6 py-4 font-[500]">
                        <Button
                          className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-[#f1f1f1]"
                          onClick={() => isShowOrderProduct(index)}
                        >
                          {isOpenOrderProduct === index ? (
                            <FaAngleDown className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                          ) : (
                            <FaAngleUp className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                          )}
                        </Button>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{order?._id}</span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{order?.paymentId ? order?.paymentId : "Cash on delivery"}</span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{order?.userId?.name}</span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{order?.delivery_address?.mobile}</span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500 block w-[200px] ">
                          {order?.delivery_address?.address_line1}, {order?.delivery_address?.city},{order?.delivery_address?.landmark}, {order?.delivery_address?.state}, {order?.delivery_address?.country}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{order?.delivery_address?.pincode}</span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{(order?.totalAmt)?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}</span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{order?.userId?.email}</span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{order?.userId?._id}</span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">
                          <Badge status={order?.order_status} />
                        </span>
                      </td>
                      <td className="px-6 py-4 font-[500]">
                        <span className="text-primary-500">{order?.delivery_address?.createdAt?.split("T")[0]}</span>
                      </td>
                    </tr>

                    {isOpenOrderProduct === index && (
                      <tr>
                        <td className="pl-23" colSpan={6}>
                          <div class="relative overflow-x-auto">
                            <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                              <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                  <th
                                    scope="col"
                                    class="px-6 py-3 whitespace-nowrap"
                                  >
                                    Product Id
                                  </th>
                                  <th
                                    scope="col"
                                    class="px-6 py-3 whitespace-nowrap"
                                  >
                                    Product Title
                                  </th>
                                  <th
                                    scope="col"
                                    class="px-6 py-3 whitespace-nowrap"
                                  >
                                    Image
                                  </th>
                                  <th
                                    scope="col"
                                    class="px-6 py-3 whitespace-nowrap"
                                  >
                                    Quantity
                                  </th>
                                  <th
                                    scope="col"
                                    class="px-6 py-3 whitespace-nowrap"
                                  >
                                    Price
                                  </th>
                                  <th
                                    scope="col"
                                    class="px-6 py-3 whitespace-nowrap"
                                  >
                                    Subtotal
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {
                                  order?.products?.map((product,index) => {
                                    return(
                                      <>
                                         <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200" key={index}>
                                  <td className="px-6 py-4 font-[500]">
                                    {product?._id}
                                  </td>
                                  <td className="px-6 py-4 font-[500]">
                                    <span className="text-primary-500">
                                      {product?.productTitle}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4 font-[500]">
                                    <img
                                      src={product?.image}
                                      alt=""
                                      className="!w-[80px] !h-[80px] object-cover rounded-md"
                                    />
                                  </td>
                                  <td className="px-6 py-4 font-[500]">
                                    <span className="text-primary-500 font-500">
                                      {product?.quantity}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4 font-[500]">
                                    <span className="text-primary-500">
                                      {(product?.price)?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4 font-[500]">
                                    <span className="text-primary-500 block w-[200px] ">
                                      {(product?.price * product?.quantity)?.toLocaleString("en-US", {style: 'currency', currency:"INR"})}  
                                    </span>
                                  </td>
                                </tr></>
                                    )
                                  })
                                }
                             
                                <tr>
                                  <td
                                    className="bg-[#f1f1f1]"
                                    colSpan={12}
                                  ></td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </td>
                      </tr>
                    )}
                          </>
                        )
                      }
                    )
                    }
         


                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Orders;
