import React, { useContext, useState } from "react";
import MyListItem from "./myListItem";
import AccountSidebar from "../../components/AccountSidebar";
import { MyContext } from "../../App";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

// const context = useContext(MyContext);
const MyList = () => {
  const context = useContext(MyContext);
  return (
    <>
      <section className="py-10 w-full">
        <div className="container flex gap-5">
          <div className="col1 w-[20%]">
            <AccountSidebar />
          </div>

          <div className="col2 w-[70%]">
            <div className="shadow-md rounded-md p-5 bg-white">
              <div className="py-2 px-3 border-b border-[rgba(0,0,0,0.1)]">
                <h2>My List</h2>
                <p className="mt-0">
                  There are{" "}
                  <span className="text-primary-500 font-bold">
                    {context?.myListData?.length}
                  </span>{" "}
                  products in your My List
                </p>
              </div>

              {context?.myListData?.length !== 0 ? (
                context?.myListData?.map((item, index) => {
                  return <MyListItem item={item} />;
                })
              ) : (
                <div className="flex items-center justify-center flex-col gap-5 py-9">
                  <img src="/list.png" alt="" className="w-[150px]" />
                  <h3>My List Currently Empty</h3>
                  <Link to={"/"}>
                    <Button className="btn-org btn-sm">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MyList;
