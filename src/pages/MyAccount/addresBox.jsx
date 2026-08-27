import React, { useContext, useState } from "react";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MyContext } from "../../App";

const ITEM_HEIGHT = 48;
const AddresBox = (props) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const context = useContext(MyContext);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const removeAddress = (id) => {
    setAnchorEl(null);
    props.removeAddress(id);
  };

  const editAddress = (id) => {
    setAnchorEl(null);
    context?.setAddressMode("edit");
    context?.toggleAddressPanel(true);
    context?.setOpenAddressPanel(true);
    context?.setAddressId(id);
  };

  return (
    <div
      key={props?.index}
      className="group addressBox w-full relative border border-dashed border-[rgba(0,0,0,0.2)]  items-center justify-center bg-[#f1f1f1] p-4 rounded-md cursor-pointer"
    >
      <span className="inline-block bg-[#e7e7e7] text-[13px] font-[600] p-1 rounded-md mb-2">
        {props?.address?.addressType}
      </span>

      <h4 className="flex gap-4">
        <span>{context?.userData?.name}</span>
        <span>+{props?.address?.mobile}</span>
      </h4>
      <span className="text-[14px] block bg-[#f1f1f1]">
        {props?.address?.address_line1 +
          " " +
          props?.address?.city +
          " " +
          props?.address?.pincode +
          " " +
          props?.address?.state +
          " " +
          props?.address?.country +
          " " +
          props?.address?.landmark}
      </span>

      <div className="absolute top-[10px] right-[10px]">
        <IconButton
          aria-label="more"
          id="long-button"
          aria-controls={open ? "long-menu" : undefined}
          aria-expanded={open ? "true" : undefined}
          aria-haspopup="true"
          onClick={handleClick}
        >
          <BsThreeDotsVertical />
        </IconButton>
        <Menu
          id="long-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            paper: {
              style: {
                maxHeight: ITEM_HEIGHT * 4.5,
                width: "20ch",
              },
            },
            list: {
              "aria-labelledby": "long-button",
            },
          }}
        >
          <MenuItem onClick={() => editAddress(props.address._id)}>
            Edit
          </MenuItem>

          <MenuItem
            onClick={() => {
              props.removeAddress(props.address._id);
            }}
          >
            Delete
          </MenuItem>
        </Menu>
      </div>
    </div>
  );
};

export default AddresBox;
