import React from "react";
import AccountSidebar from "../../components/AccountSidebar";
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
import { PhoneInput } from "react-international-phone";
import Select from "@mui/material/Select";
import CircularProgress from "@mui/material/CircularProgress";
import { Button, MenuItem } from "@mui/material";
import {
  deleteData,
  editData,
  fetchDataFromApi,
  postData,
} from "../../utils/api";
import { useEffect } from "react";
import { MdDeleteOutline } from "react-icons/md";
import AddresBox from "./addresBox";

const label = { inputProps: { "aria-label": "Radio demo" } };
export const Address = () => {
  const context = useContext(MyContext);
  const [address, setAddress] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenModel, setIsOpenModel] = useState(false);
  const [phone, setPhone] = useState("");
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

  const [addressType, setAddressType] = useState("");
  const [mode, setMode] = useState("add");
  const [addressId, setAddressId] = useState("");

  const handleClose = () => {
    setIsOpenModel(false);
  };

  const handleChangeStatus = (event) => {
    setStatus(event.target.value);

    setFormFields((prev) => ({
      ...prev,
      status: event.target.value,
    }));
  };

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields(() => {
      return {
        ...formFields,
        [name]: value,
      };
    });
  };

  // ....... address .........

  // removeAddress ...........

  useEffect(() => {
    if (context?.userData?._id !== "" && context?.userData?._id !== undefined) {
      setAddress(context?.userData?.address_details);
    }
  }, [context?.userData]);

  useEffect(() => {
    if (context?.userData?._id) {
      setFormFields((prev) => ({
        ...prev,
        userId: context.userData._id,
      }));
    }
  }, [context?.userData]);

  const removeAddress = (id) => {
    deleteData(`/api/address/${id}`).then((res) => {
      context.openAlertBox("success", res?.message);
      if (context?.userData?._id) {
        fetchDataFromApi(
          `/api/address/get?userId=${context?.userData?._id}`
        ).then((res) => {
          setAddress(res.address);
          context?.getUserDeatails()
        });
      }
    });
  };

  // .......... edit address ..........

  return (
    <>
      <section className="py-10 w-full">
        <div className="container flex gap-5">
          <div className="col1 w-[20%]">
            <AccountSidebar></AccountSidebar>
          </div>

          <div className="col2 w-[50%]">
            <div className="card bg-white p-5 shadow-md rounded-md mb-5">
              <div className="flex items-center pb-3">
                <h2 className="pb-0">Address</h2>
              </div>

              <div
                className="flex items-center justify-center hover:bg-[#e7f3f9] p-5 border border-dashed border-[rgba(0,0,0,0.2)] bg-[#f1f1f1] cursor-pointer"
                onClick={() => context.setOpenAddressPanel(true)}
              >
                <span className="text-[14px] font-[500]">Add Address</span>
              </div>

              <br />
              <div className="flex gap-2 flex-col  mt-4">
                {address?.length > 0 ? (
                  address.map((address, index) => {
                    return (
                      <AddresBox
                        key={index}
                        address={address}
                        removeAddress={removeAddress}
                        setMode={setMode}
                      />
                    );
                  })
                ) : (
                  <p>No address found</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Address;
