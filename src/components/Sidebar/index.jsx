import React, { useContext, useEffect, useState } from "react";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import "./style.css";
import { Collapse } from "react-collapse";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { Button } from "@mui/material";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import Rating from "@mui/material/Rating";
import { MyContext } from "../../App";
import { postData } from "../../utils/api";
import { useLocation } from "react-router-dom";
const Sidebar = (props) => {
  const [isOpenCategoryFilter, setIsOpenCategoryFilter] = useState(true);

  const [filters, setFilter] = useState({
    catId: [],
    subCatId: [],
    thirdsubCatId: [],
    minPrice: "",
    maxPrice: "",
    rating: "",
    page: 1,
    limit: 30,
  });

  const [price, setPrice] = useState([0, 600000]);

  const context = useContext(MyContext);
  const location = useLocation();

  // handleCheckboxChange >>>>>>>>>>>>>>>>>>>>
  const handleCheckboxChange = (field, value) => {

    context?.setSearchData([]);
    const currentValues = filters[field] || [];
    const updatedValues = currentValues?.includes(value)
      ? currentValues.filter((item) => item !== value)
      : [...currentValues, value];

    setFilter((prev) => ({
      ...prev,
      [field]: updatedValues,
    }));

    if (field === "catId") {
      setFilter((prev) => ({
        ...prev,
        subCatId: [],
        thirdsubCatId: [],
      }));
    }
  };

  useEffect(() => {
    const url = window.location.href;
    const queryParameters = new URLSearchParams(location.search);

    if (url.includes("catId")) {
      const CategoryId = queryParameters.get("catId");
      const catArr = [];
      catArr.push(CategoryId);
      filters.catId = catArr;
      filters.subCatId = [];
      filters.thirdsubCatId = [];
      context?.setSearchData([]);
    }

    if (url.includes("subCatId")) {
      const subCategoryId = queryParameters.get("subCatId");
      const subcatArr = [];
      subcatArr.push(subCategoryId);
      filters.subCatId = subcatArr;
      filters.catId = [];
      filters.thirdsubCatId = [];
      filters.rating = [];
      context?.setSearchData([]);
    }

    if (url.includes("thirdsubCatId")) {
      const thirdcategoryId = queryParameters.get("thirdsubCatId");
      const thirdcatArr = [];
      thirdcatArr.push(thirdcategoryId);
      filters.thirdsubCatId = thirdcatArr;
      filters.subCatId = [];
      filters.catId = [];
      filters.rating = [];
      context?.setSearchData([]);
    }

    filters.page = 1;

    setTimeout(() => {
      filtersData();
    }, 200);

  }, [location]);

  const filtersData = () => {
    props.setIsLoading(true);

    console.log(context?.searchData)

    if(context?.searchData?.products?.length>0) {
      props.setProductsData(context?.searchData)
      props.setIsLoading(false)
      props.setTotalPages(context?.searchData?.totalPages)
      window.scrollTo(0, 0)
    }else {
      postData(`/api/product/filters`, filters).then((res) => {
      props.setProductsData(res);
      props.setIsLoading(false);
      props.setTotalPages(res?.totalPages);
      window.scroll(0, 0);
    });
    }
  };

  useEffect(() => {
    filters.page = props.page;
    filtersData();
  }, [filters, props.page]);

  useEffect(() => {
    setFilter((prev) => ({
      ...prev,
      minPrice: price[0],
      maxPrice: price[1],
    }));
  }, [price]);

  return (
    <aside className="sidebar py-5 sticky top-[130px] z-50">
      <div className="box">
        <h3 className="mb-3 text-[16px] font-[500] flex items-center pr-8">
          Shop By Category
          <Button
            className="!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-black"
            onClick={() => setIsOpenCategoryFilter(!isOpenCategoryFilter)}
          >
            {isOpenCategoryFilter === true ? <FaAngleUp /> : <FaAngleDown />}
          </Button>
        </h3>
        <Collapse isOpened={isOpenCategoryFilter}>
          <div className="scroll px-4 relative -left-[13px]">
            {context?.catData?.length !== 0 &&
              context?.catData?.map((item, index) => {
                return (
                  <FormControlLabel
                    key={index}
                    value={item?._id}
                    checked={filters?.catId?.includes(item?._id)}
                    control={<Checkbox size="small" />}
                    label={item?.name}
                    onChange={() => handleCheckboxChange("catId", item?._id)}
                    className="w-full"
                  />
                );
              })}
          </div>
        </Collapse>
      </div>

      <div className="box mt-4">
        <h3 className="mb-3 text-[16px] font-[500] flex items-center pr-8">
          Filter By Price
        </h3>
        <RangeSlider
          value={price}
          onInput={setPrice}
          min={100}
          max={600000}
          setP={5}
        />
        <div className="flex pt-4 pb-2 priceRange">
          <span className="text-[13px]">
            From: <strong className="text-dark">RS: {price[0]}</strong>
          </span>
          <span className="ml-auto">
            From:{" "}
            <strong className="text-dark text-[13px]">RS: {price[0]}</strong>
          </span>
        </div>
      </div>

      <div className="box mt-4">
        <h3 className="mb-3 text-[16px] font-[500] flex items-center pr-8">
          Filter By Rating
        </h3>

        {/* 5 rating .............  */}
        <div className="flex items-center">
          <FormControlLabel
            value={5}
            checked={filters?.rating?.includes(5)}
            control={<Checkbox size="small" />}
            onChange={() => handleCheckboxChange("rating", 5)}
          />

          <Rating name="rating" size="small" value={5} readOnly />
        </div>

        {/* 4 rating >>>>>>>>>>>>>>>>  */}
        <div className="flex items-center">
          <FormControlLabel
            value={4}
            checked={filters?.rating?.includes(4)}
            control={<Checkbox size="small" />}
            onChange={() => handleCheckboxChange("rating", 4)}
          />

          <Rating name="rating" size="small" value={4} readOnly />
        </div>

        {/* 3 rating >>>>>>>>>>>>>>>>  */}
        <div className="flex items-center">
          <FormControlLabel
            value={3}
            checked={filters?.rating?.includes(3)}
            control={<Checkbox size="small" />}
            onChange={() => handleCheckboxChange("rating", 3)}
          />

          <Rating name="rating" size="small" value={3} readOnly />
        </div>
        {/* 2 rating >>>>>>>>>>>>>>>>  */}
        <div className="flex items-center">
          <FormControlLabel
            value={2}
            checked={filters?.rating?.includes(2)}
            control={<Checkbox size="small" />}
            onChange={() => handleCheckboxChange("rating", 2)}
          />

          <Rating name="rating" size="small" value={2} readOnly />
        </div>

        {/* 1 rating >>>>>>>>>>>>>>>>  */}
        <div className="flex items-center">
          <FormControlLabel
            value={1}
            checked={filters?.rating?.includes(1)}
            control={<Checkbox size="small" />}
            onChange={() => handleCheckboxChange("rating", 1)}
          />

          <Rating name="rating" size="small" value={1} readOnly />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
