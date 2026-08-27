import React, { useContext, useState } from "react";
import "../Search/style.css";
import Button from "@mui/material/Button";
import { FaSearch } from "react-icons/fa";
import { MyContext } from "../../App";
import { fetchDataFromApi, postData } from "../../utils/api";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";
const Search = () => {

  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false)
  // const [searchData, setSearchData] = useState([]);
  const context = useContext(MyContext)
  const navigate = useNavigate()

  const onChangeInput = (e) => {
    setSearchQuery(e.target.value)

 

  }

  const search = () => {
    // context?.setSearchData(searchData)
setIsLoading(true)
       const obj= {
      page: 1,
      limit: 3,
      query: searchQuery,
    }

    if(searchQuery !== "") {
      postData(`/api/product/search/get`,obj).then((res) => {
        context?.setSearchData(res)
        setIsLoading(false)
        navigate("/search")
        // setSearchData(res)
      })
    }

   
  }

  return (
    <div className="searchBox w-[100%] h-[50px] bg-[#e5e5e5] rounded-[5px] relative p-2">
      <input
        type="text"
        placeholder="Search for products..."
        className="w-full h-[35px] focus:outline-none bg-inherit
        p-2 text-[15px]"
        value={searchQuery}
        onChange={onChangeInput}
      />
      <Button className="!absolute top-2 right-1 z-50 !w-[35px] !min-w-[37px] h-[35px] !rounded-full !text-black" onClick={search}>
        
        {
          isLoading === true ? <CircularProgress/> : <FaSearch className="text-[#4e4e4e] text-[16px]"/>
        }
        
      </Button>
    </div>
  );
};

export default Search;
