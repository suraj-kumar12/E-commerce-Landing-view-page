import React, { useEffect } from "react";
import { useContext } from "react";
import { MyContext } from "../../App";
import { useState } from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import CircularProgress from "@mui/material/CircularProgress";
import { PhoneInput } from "react-international-phone";
import { editData, fetchDataFromApi, postData } from "../../utils/api";
import { Button } from "@mui/material";

const AddAddress = () => {
  const context = useContext(MyContext);
  const [address, setAddress] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenModel, setIsOpenModel] = useState(false);
  const [phone, setPhone] = useState("");

  const [addressType, setAddressType] = useState("");
  const [addressId, setAddressId] = useState("");
  const [formFields, setFormFields] = useState({
    address_line1: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    mobile: "",
    userId: "",
    landmark: "",
    addressType: "",
  });

  useEffect(() => {
    if (context?.userData?._id) {
      setFormFields((prev) => ({
        ...prev,
        userId: context.userData._id,
      }));
    }
  }, [context?.userData]);

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields(() => {
      return {
        ...formFields,
        [name]: value,
      };
    });
  };

  const handleChangeAddressType = (event) => {
    setAddressType(event.target.value);
    setFormFields((prev) => ({
      ...prev,
      addressType: event.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.address_line1 === "") {
      context.openAlertBox("error", "Please enter Address Line 1");
      setIsLoading(false);
      return;
    }

    if (formFields.city === "") {
      context.openAlertBox("error", "Please enter your city name");
      setIsLoading(false);
      return;
    }

    if (formFields.state === "") {
      context.openAlertBox("error", "Please enter  your state");
      setIsLoading(false);
      return;
    }

    if (formFields.pincode === "") {
      context.openAlertBox("error", "Please enter  your pincode");
      setIsLoading(false);
      return;
    }

    if (formFields.country === "") {
      context.openAlertBox("error", "Please enter  your country");
      setIsLoading(false);
      return;
    }

    if (formFields.landmark === "") {
      context.openAlertBox("error", "Please enter  your landmark");
      setIsLoading(false);
      return;
    }

    if (formFields.addressType === "") {
      context.openAlertBox("error", "Please select  your address type");
      setIsLoading(false);
      return;
    }

    if (formFields.mobile === "") {
      context.openAlertBox(
        "error",
        "Please enter  your 10-digit mobile number"
      );
      setIsLoading(false);
      return;
    }

    if (context?.addressMode === "add") {
      // update user-Detail .................
      postData(`/api/address/add`, formFields, {
        withCredentials: true,
      }).then((res) => {
        if (res?.error !== true) {
          setTimeout(() => {
            setIsLoading(false);
            context.openAlertBox("success", res?.message);
            context?.setOpenAddressPanel(false);
          }, 500);

          context?.getUserDeatails();

          setFormFields({
            address_line1: "",
            city: "",
            state: "",
            pincode: "",
            country: "",
            mobile: "",
            userId: "",
            landmark: "",
          });

          setAddressType("");
          setPhone("");
        } else {
          context.openAlertBox("error", res?.message);
          setIsLoading(false);
        }
      });
    }
   
    if (context?.addressMode === "edit") {
      setIsLoading(true);
      editData(`/api/address/${addressId}`, formFields, {
      
        withCredentials: true,
      }).then((res) => {
        if (res?.data?.error !== true) {
          context.openAlertBox("success", res?.data?.message);
          setIsOpenModel(false);
          fetchDataFromApi(
            `/api/address/get?userId=${context?.userData?._id}`
          ).then((res) => {
            setTimeout(() => {
              setIsLoading(false);
              context?.setOpenAddressPanel(false)
            }, 500);

            setAddress(res.address);
            setIsOpenModel(false);
            setFormFields({
              address_line1: "",
              city: "",
              state: "",
              pincode: "",
              country: "",
              mobile: "",
              userId: "",
              landmark: "",
            });

            setAddressType("");
            setPhone("");
          });
        }
      });
    }
  };

  useEffect(() => {
    if (context?.addressMode === "edit") {
      fetchAddress(context?.addressId);
    }
  }, [context?.addressMode]);

  const fetchAddress = (id) => {
    setAddressId(id);
    fetchDataFromApi(`/api/address/get/${id}`).then((res) => {
      const a = res.address;

      setFormFields({
        address_line1: String(a.address_line1 || ""),
        city: String(a.city || ""),
        state: String(a.state || ""),
        pincode: String(a.pincode || ""),
        country: String(a.country || ""),
        mobile: String(a.mobile || ""), // important
        userId: String(a.userId || ""),
        landmark: String(a.landmark || ""),
        addressType: String(a.addressType || ""),
      });

      setAddressType(String(a.addressType || ""));
      setPhone(String(a.mobile || ""));
    });
  };

  return (
    <form className="p-8 py-3 pb-5" onSubmit={handleSubmit}>
      <div className="flex items-center gap-5 pb-5">
        <div className="col w-[100%]">
          <TextField
            className="w-full"
            label="Address Line 1"
            variant="outlined"
            size="small"
            name="address_line1"
            value={formFields.address_line1}
            onChange={onChangeInput}
          />
        </div>
      </div>

      <div className="flex items-center gap-5 pb-5">
        <div className="col w-[50%]">
          <TextField
            className="w-full"
            label="City"
            variant="outlined"
            size="small"
            name="city"
            value={formFields.city}
            onChange={onChangeInput}
          />
        </div>

        <div className="col w-[50%]">
          <TextField
            className="w-full"
            label="State"
            variant="outlined"
            size="small"
            name="state"
            value={formFields.state}
            onChange={onChangeInput}
          />
        </div>
      </div>

      <div className="flex items-center gap-5 pb-5">
        <div className="col w-[50%]">
          <TextField
            className="w-full"
            label="pincode"
            variant="outlined"
            size="small"
            name="pincode"
            value={formFields.pincode}
            onChange={onChangeInput}
          />
        </div>

        <div className="col w-[50%]">
          <TextField
            className="w-full"
            label="Country"
            variant="outlined"
            size="small"
            name="country"
            value={formFields.country}
            onChange={onChangeInput}
          />
        </div>
      </div>

      <div className="flex items-center gap-5 pb-5">
        <div className="col w-[50%]">
          <PhoneInput
            defaultCountry="in"
            value={phone}
            onChange={(phone) => {
              setPhone(phone);
              setFormFields(() => ({
                ...formFields,
                mobile: phone,
              }));
            }}
          />
        </div>

        <div className="col w-[50%]">
          <TextField
            className="w-full"
            label="Landmark"
            variant="outlined"
            size="small"
            name="landmark"
            value={formFields.landmark}
            onChange={onChangeInput}
          />
        </div>
      </div>

      <div className="flex gap-5 pb-5 flex-col">
        <FormControl>
          <FormLabel id="demo-row-radio-buttons-group-label">
            Address Type
          </FormLabel>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group"
            value={addressType}
            onChange={handleChangeAddressType}
          >
            <FormControlLabel value="Home" control={<Radio />} label="Home" />
            <FormControlLabel
              value="Office"
              control={<Radio />}
              label="Office"
            />
          </RadioGroup>
        </FormControl>
      </div>

      <div className="flex gap-5">
        <Button
          className="btn-org btn-lg w-full flex gap-2 items-center"
          type="submit"
        >
          {isLoading === true ? <CircularProgress color="inherit" /> : "save"}
        </Button>

        {/* <Button
          className="btn-org btn-lg btn-border w-full flex gap-2 items-center"
          onClick={handleClose}
        >
          Cancel
        </Button> */}
      </div>
    </form>
  );
};

export default AddAddress;
