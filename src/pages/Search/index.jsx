import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import ProductItem from "../../components/ProductItem";
import ProductItemListView from "../../components/ProductItemListView";

import { IoGrid } from "react-icons/io5";
import { Button } from "@mui/material";
import { LuMenu } from "react-icons/lu";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Pagination from "@mui/material/Pagination";
import { Link } from "react-router-dom";
import ProductLoading from "../../components/productLoading";
import { postData } from "../../utils/api";

const SearchPage = () => {
  const [itemView, setItemView] = useState("grid");
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [productsData, setProductsData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedSortVal, setSelectedSortVal] = useState("Name, A to Z");
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSortBy = (name, order, products, value) => {
    setSelectedSortVal(value);
    postData(`/api/product/sortBy`, {
      products: products,
      sortBy: name,
      order: order,
    }).then((res) => {
      setProductsData(res);
      setAnchorEl(null);
    });
  };

  return (
    <section className="py-5 pb-0">
      <div className="container">
        <Breadcrumbs aria-label="breadcrumb">
          <Link
            underline="hover"
            color="inherit"
            to="/"
            className="link transition"
          >
            Home
          </Link>
          <Link
            underline="hover"
            color="inherit"
            to="/material-ui/getting-started/installation/"
            className="link transition"
          >
            Fashion
          </Link>
        </Breadcrumbs>
      </div>

      <div className="bg-white mt-4 p-2">
        <div className="container flex gap-2">
          <div className="sidebarWrapper bg-white w-[20%]">
            <Sidebar
              productsData={productsData}
              setProductsData={setProductsData}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              page={page}
              setTotalPages={setTotalPages}
            />
          </div>

          <div className="rightContent w-[80%]  py-3 ">
            <div className="bg-[#f1f1f1] sticky top-[56px] z-[99] p-2 w-full mb-4 rounded-md col1 flex items-center justify-between">
              <div className="col1 flex items-center itemViewActions">
                <Button
                  className={`!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !text-[#000] ${
                    itemView === "list" && "active"
                  }`}
                  onClick={() => setItemView("list")}
                >
                  <LuMenu className="text-[rgba(0,0,0,0.7)]" />
                </Button>
                <Button
                  className={`!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !text-[#000] ${
                    itemView === "grid" && "active"
                  }`}
                  onClick={() => setItemView("grid")}
                >
                  <IoGrid className="text-[rgba(0,0,0,0.7)]" />
                </Button>

                <span className="text-[14px] font-[500] pl-3 text-[rgba(0,0,0,0.7)]">
                  There are <span className="text-red-800 font-semibold">
    {productsData?.products?.length || 0}
  </span>   products.
                </span>
              </div>

              <div className="col12 ml-auto flex items-center justify-end gap-3 pr-4 !capitalize">
                <span className="text-[14px] font-[500] pl-3 text-[rgba(0,0,0,0.7)]">
                  Sort By
                </span>

                <Button
                  id="basic-button"
                  aria-controls={open ? "basic-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? "true" : undefined}
                  onClick={handleClick}
                  className="!bg-white !text-[12px] !text-[#000] !border-1 !border-[#000]"
                >
                  {selectedSortVal}
                </Button>
                <Menu
                  id="basic-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  slotProps={{
                    list: {
                      "aria-labelledby": "basic-button",
                    },
                  }}
                >
                  {/* A to Z .......  */}
                  <MenuItem
                    onClick={() =>
                      handleSortBy("name", "asc", productsData, "Name, A to Z")
                    }
                    className="!text-[13px] !text-[#000] !capitalize"
                  >
                    Name, A to Z
                  </MenuItem>

                  {/* Z to A ..........  */}
                  <MenuItem
                    onClick={() =>
                      handleSortBy("name", "desc", productsData, "Name, Z to A")
                    }
                    className="!text-[13px] !text-[#000] !capitalize"
                  >
                    Name, Z to A
                  </MenuItem>

                  {/* price ....A to z.......  */}
                  <MenuItem
                    onClick={() =>
                      handleSortBy(
                        "price",
                        "asc",
                        productsData,
                        "Price, A to Z"
                      )
                    }
                    className="!text-[13px] !text-[#000] !capitalize"
                  >
                    Price, low to High
                  </MenuItem>

                  {/* price ....Z to A.......  */}
                  <MenuItem
                    onClick={() =>
                      handleSortBy(
                        "price",
                        "desc",
                        productsData,
                        "Price, Z to A"
                      )
                    }
                    className="!text-[13px] !text-[#000] !capitalize"
                  >
                    Price, High to low
                  </MenuItem>
                </Menu>
              </div>
            </div>

            <div
              className={`grid ${
                itemView === "grid"
                  ? "grid-cols-4 md:grid-cols-4"
                  : "grid-cols-1 md:grid-cols-1"
              } gap-4`}
            >
              {itemView === "grid" ? (
                <>
                  {isLoading === true ? (
                    <ProductLoading />
                  ) : (
                    productsData?.products?.length !== 0 &&
                    productsData?.products?.map((item, index) => {
                      return <ProductItem item={item} key={index} />;
                    })
                  )}
                </>
              ) : (
                <>
                  {isLoading === true ? (
                    <ProductLoading />
                  ) : (
                    productsData?.products?.length !== 0 &&
                    productsData?.products?.map((item, index) => {
                      return <ProductItemListView key={index} item={item} />;
                    })
                  )}
                </>
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center mt-10">
                <Pagination
                  count={totalPages}
                  page={page}
                  showFirstButton
                  showLastButton
                  onChange={(e, value) => setPage(value)}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchPage;
