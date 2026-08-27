import React, { useContext, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { Link } from "react-router-dom";
import { GoTriangleDown } from "react-icons/go";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { Rating } from "@mui/material";
import { MyContext } from "../../App";
import { deleteData, editData } from "../../utils/api";

const CartItem = (props) => {
  const context = useContext(MyContext);

  // ----- STATES -----
  const [selectedSize, setSelectedSize] = useState(props.size);
  const [selectedRam, setSelectedRam] = useState(props.item.ram);
  const [selectedWeight, setSelectedWeight] = useState(props.item.weight);
  const [selectedQty, setSelectedQty] = useState(props.qty);

  // Anchor states for dropdown menus
  const [sizeAnchorEl, setSizeAnchorEl] = useState(null);
  const [ramAnchorEl, setRamAnchorEl] = useState(null);
  const [weightAnchorEl, setWeightAnchorEl] = useState(null);
  const [qtyAnchorEl, setQtyAnchorEl] = useState(null);

  // Menu open booleans
  const openSize = Boolean(sizeAnchorEl);
  const openRam = Boolean(ramAnchorEl);
  const openWeight = Boolean(weightAnchorEl);
  const openQty = Boolean(qtyAnchorEl);

  // ----- OPEN MENU HANDLERS -----
  const handleClickSize = (e) => setSizeAnchorEl(e.currentTarget);
  const handleClickRam = (e) => setRamAnchorEl(e.currentTarget);
  const handleClickWeight = (e) => setWeightAnchorEl(e.currentTarget);
  const handleClickQty = (e) => setQtyAnchorEl(e.currentTarget);

  // ----- CLOSE MENU -----
  const closeSizeMenu = () => setSizeAnchorEl(null);
  const closeRamMenu = () => setRamAnchorEl(null);
  const closeWeightMenu = () => setWeightAnchorEl(null);
  const closeQtyMenu = () => setQtyAnchorEl(null);

  // ----- UPDATE CART IN BACKEND -----
  const updateBackend = (updatedObj) => {
    editData(`/api/cart/update-qty`, updatedObj).then((res) => {
      if (res?.data?.error === false) {
        context.openAlertBox("success", res?.data?.message);
        context?.getCartItems();
      }
    });
  };

  // ----- UPDATE SIZE -----
  const updateSize = (newSize) => {
    closeSizeMenu();
    setSelectedSize(newSize);

    updateBackend({
      _id: props.item._id,
      qty: selectedQty,
      size: newSize,
      ram: selectedRam,
      weight: selectedWeight,
      subTotal: props.item.price * selectedQty,
    });
  };

  // ----- UPDATE RAM -----
  const updateRam = (newRam) => {
    closeRamMenu();
    setSelectedRam(newRam);

    updateBackend({
      _id: props.item._id,
      qty: selectedQty,
      size: selectedSize,
      ram: newRam,
      weight: selectedWeight,
      subTotal: props.item.price * selectedQty,
    });
  };

  // ----- UPDATE WEIGHT -----
  const updateWeight = (newWeight) => {
    closeWeightMenu();
    setSelectedWeight(newWeight);

    updateBackend({
      _id: props.item._id,
      qty: selectedQty,
      size: selectedSize,
      ram: selectedRam,
      weight: newWeight,
      subTotal: props.item.price * selectedQty,
    });
  };

  // ----- UPDATE QTY -----
  const updateQuantity = (newQty) => {
    closeQtyMenu();
    setSelectedQty(newQty);

    updateBackend({
      _id: props.item._id,
      qty: newQty,
      size: selectedSize,
      ram: selectedRam,
      weight: selectedWeight,
      subTotal: props.item.price * newQty,
    });
  };

  const removeItem = (id) => {
    deleteData(`/api/cart/delete-cart-item/${id}`).then((res) => {
      console.log("delete", res);
      if (res?.error === false) {
        context.openAlertBox("success", res?.message);
        context.getCartItems();
      }
    });
  };

  return (
    <div className="cartItem w-full p-3 flex items-center gap-4 pb-5 border-b border-[rgba(0,0,0,0.1)]">
      {/* Product Image */}
      <div className="img w-[15%] rounded-md overflow-hidden">
        <Link to={`/productDetails/${props.item._id}`} className="group">
          <img
            src={props.item.image}
            alt=""
            className="w-full group-hover:scale-105 transition-all"
          />
        </Link>
      </div>

      {/* Info */}
      <div className="info w-[85%] relative">
        <IoMdClose
          className="cursor-pointer absolute top-0 right-0 text-[22px] link"
          onClick={() => removeItem(props?.item?._id)}
        />

        <span className="text-[13px]">{props.item.brand}</span>
        <h3 className="text-[15px] mb-2">
          <Link className="link">{props.item.productTitle}</Link>
        </h3>

        <Rating
          name="size-small"
          value={props.item.rating}
          size="small"
          readOnly
        />

        <div className="flex items-center gap-4 mt-2">
          {/* SIZE */}
          {props.item.size !== "" && props.productSizeData.length > 0 && (
            <div className="relative">
              <span
                className="flex items-center bg-[#f1f1f1] text-[11px] font-[600] py-1 px-2 rounded-md cursor-pointer"
                onClick={handleClickSize}
              >
                Size: {selectedSize} <GoTriangleDown />
              </span>

              <Menu
                id="size-menu"
                anchorEl={sizeAnchorEl}
                open={openSize}
                onClose={closeSizeMenu}
              >
                {props.productSizeData.map((option, index) => (
                  <MenuItem
                    key={index}
                    selected={option.name === selectedSize}
                    onClick={() => updateSize(option.name)}
                  >
                    {option.name}
                  </MenuItem>
                ))}
              </Menu>
            </div>
          )}

          {/* RAM */}
          {props.item.ram !== "" && props.productRamsData.length > 0 && (
            <div className="relative">
              <span
                className="flex items-center bg-[#f1f1f1] text-[11px] font-[600] py-1 px-2 rounded-md cursor-pointer"
                onClick={handleClickRam}
              >
                RAM: {selectedRam} <GoTriangleDown />
              </span>

              <Menu
                id="ram-menu"
                anchorEl={ramAnchorEl}
                open={openRam}
                onClose={closeRamMenu}
              >
                {props.productRamsData.map((option, index) => (
                  <MenuItem
                    key={index}
                    selected={option.name === selectedRam}
                    onClick={() => updateRam(option.name)}
                  >
                    {option.name}
                  </MenuItem>
                ))}
              </Menu>
            </div>
          )}

          {/* WEIGHT */}
          {props.item.weight !== "" && props.productWeightData.length > 0 && (
            <div className="relative">
              <span
                className="flex items-center bg-[#f1f1f1] text-[11px] font-[600] py-1 px-2 rounded-md cursor-pointer"
                onClick={handleClickWeight}
              >
                Weight: {selectedWeight} <GoTriangleDown />
              </span>

              <Menu
                id="weight-menu"
                anchorEl={weightAnchorEl}
                open={openWeight}
                onClose={closeWeightMenu}
              >
                {props.productWeightData.map((option, index) => (
                  <MenuItem
                    key={index}
                    selected={option.name === selectedWeight}
                    onClick={() => updateWeight(option.name)}
                  >
                    {option.name}
                  </MenuItem>
                ))}
              </Menu>
            </div>
          )}

          {/* QUANTITY */}
          <div className="relative">
            <span
              className="flex items-center bg-[#f1f1f1] text-[11px] font-[600] py-1 px-2 rounded-md cursor-pointer"
              onClick={handleClickQty}
            >
              Qty: {selectedQty} <GoTriangleDown />
            </span>

            <Menu
              id="qty-menu"
              anchorEl={qtyAnchorEl}
              open={openQty}
              onClose={closeQtyMenu}
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <MenuItem key={num} onClick={() => updateQuantity(num)}>
                  {num}
                </MenuItem>
              ))}
            </Menu>
          </div>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-4 mt-2">
          <span className="oldPrice text-black font-bold text-[14px]">
            ${props.item.price}
          </span>
          <span className="line-through text-gray-500 text-[14px] font-bold">
            ${props.item.oldPrice}
          </span>
          <span className="text-primary-500 font-bold text-[14px]">
            {props.item.discount}% off
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
