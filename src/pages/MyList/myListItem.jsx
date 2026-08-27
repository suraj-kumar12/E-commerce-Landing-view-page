import React, { useContext, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { Link } from "react-router-dom";
import { Button, Rating } from "@mui/material";
import { deleteData, fetchDataFromApi } from "../../utils/api";
import { MyContext } from "../../App";

const MyListItem = (props) => {
  const context = useContext(MyContext);

  const removeItem = (id) => {
    deleteData(`/api/mylist/${id}`).then((res) => {
      if (res?.error === false) {
        context?.openAlertBox("success", res?.message);
        context?.getMyListData();
      } else {
        context?.openAlertBox("error", res?.message);
      }
    });
  };

  return (
    <>
      <div className="cartItem w-full p-3 flex items-center gap-4 pb-5 border-b border-[rgba(0,0,0,0.1)]">
        <div className="img w-[15%] rounded-md overflow-hidden">
          <Link to={`/product/${props?.item?.productId}`} className="group">
            <img
              src={props?.item?.image}
              alt=""
              className="w-full group-hover:scale-105 transition-all"
            />
          </Link>
        </div>

        <div className="info w-[85%] relative">
          <Button
            className="cursor-pointer !absolute top-[0px] right-[0px]  link transition-all !h-[40px] !w-[40px] !min-w-[40px] !rounded-full hover:bg-primary-500 text-white "
            onClick={() => removeItem(props?.item?._id)}
          >
            <IoMdClose className="!text-[28px] text-black" />
          </Button>

          <span className="text-[13px]">{props?.item?.brand}</span>
          <h3 className="text-[15px]">
            <Link to={`/product/${props?.item?.productId}`} className="link">
              {props?.item?.productTitle?.substr(0, 70) + "..."}
            </Link>
          </h3>

          <Rating
            name="size-small"
            value={props?.item?.rating}
            size="small"
            readOnly
          />

          {/* <div className="flex items-center gap-4 mt-2">
            <div className="relative">
              <span
                className="flex items-center justify-center bg-[#f1f1f1] text-[11px] font-[600] py-1 px-2 rounded-md cursor-pointer"
                onClick={handleClickSize}
              >
                Size: {selectedSize}
                <GoTriangleDown />
              </span>

              <Menu
                id="size-menu"
                anchorEl={sizeAnchorEl}
                open={openSize}
                onClose={() => handleCloseSize(null)}
                slotProps={{
                  list: {
                    "aria-labelledby": "basic-button",
                  },
                }}
              >
                <MenuItem onClick={() => handleCloseSize("S")}>S</MenuItem>
                <MenuItem onClick={() => handleCloseSize("M")}>M</MenuItem>
                <MenuItem onClick={() => handleCloseSize("XL")}>L</MenuItem>
                <MenuItem onClick={() => handleCloseSize("XL")}>XL</MenuItem>
                <MenuItem onClick={() => handleCloseSize("XXL")}>XXL</MenuItem>
              </Menu>
            </div>

            <div className="relative">
              <span
                className="flex items-center justify-center bg-[#f1f1f1] text-[11px] font-[600] py-1 px-2 rounded-md cursor-pointer"
                onClick={handleClickQty}
              >
                Qty: {selectedQty}
                <GoTriangleDown />
              </span>

              <Menu
                id="size-menu"
                anchorEl={qtyAnchorEl}
                open={openQty}
                onClose={() => handleCloseQty(null)}
                slotProps={{
                  list: {
                    "aria-labelledby": "basic-button",
                  },
                }}
              >
                <MenuItem onClick={() => handleCloseQty(1)}>1</MenuItem>
                <MenuItem onClick={() => handleCloseQty(2)}>2</MenuItem>
                <MenuItem onClick={() => handleCloseQty(3)}>3</MenuItem>
                <MenuItem onClick={() => handleCloseQty(4)}>4</MenuItem>
                <MenuItem onClick={() => handleCloseQty(5)}>5</MenuItem>
              </Menu>
            </div>
          </div> */}

          <div className="flex items-center gap-4 mt-2 mb-2">
            <span className="oldPrice text-black font-bold text-[14px]">
              &#8377;{props?.item?.price}
            </span>
            <span className="oldPrice line-through text-gray-500 text-[14px] font-bold">
              &#8377;{props?.item?.oldPrice}
            </span>

            <span className="oldPrice text-primary-500 font-bold text-[14px]">
              {props?.item?.discount}%
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default MyListItem;
