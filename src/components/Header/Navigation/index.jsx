import React, { useContext, useState } from "react";
import { Button } from "@mui/material";
import { HiMenuAlt1 } from "react-icons/hi";
import { FaAngleDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoRocketOutline } from "react-icons/io5";
import CategoryPanel from "./CategoryPanel";
import { useEffect } from "react";
import { fetchDataFromApi } from "../../../utils/api";
import { MyContext } from "../../../App";

const Navigation = () => {
  const [isOpenCatPanel, setIsOpenCatPanel] = useState(false);
  const [catData, setCatData] = useState([]);

  const context = useContext(MyContext);

  useEffect(() => {
    setCatData(context.catData);
  }, [context.catData]);

  const openCategoryPanel = () => {
    setIsOpenCatPanel(!isOpenCatPanel);
  };

  return (
    <>
      <nav>
        <div className="container flex items-center justify-end gap-5">
          <div className="col_1 w-[18%]">
            <Button
              className="!text-black gap-2 w-full"
              onClick={openCategoryPanel}
            >
              <HiMenuAlt1 className="text-[18px]" />
              Shop By Categories
              <FaAngleDown className="text-[16px] ml-auto cursor-pointer" />
            </Button>
          </div>

          <div className="col_2 w-[64%]">
            <ul className="flex items-center gap-3 nav">
              <li className="list-none">
                <Link to="/">
                  <Button className="!font-medium !text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252] capitalize !py-4">
                    Home
                  </Button>
                </Link>
              </li>

              {/* Fashion .......  */}

              {catData?.length !== 0 &&
                catData?.map((cat, index) => {
                  return (
                    <>
                      <li className="list-none relative" key={index}>
                        <Link
                          to={`/productlisting?catId=${cat?._id}`}
                          className="link transition text-[16px] font-[500]"
                        >
                          <Button className="!font-medium !text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252] capitalize !py-4">
                            {cat?.name}
                          </Button>
                        </Link>

                        {cat?.children?.length !== 0 && (
                          <div className="submenu absolute top-[120%] left-0 min-w-[200px] bg-white shadow-md opacity-0  transition-all">
                            <ul>
                              {cat?.children?.map((subCat, index) => {
                                return (
                                  <li className="list-none w-full relative">
                                    <Link to={"/"} className="w-full">
                                      <Button className="!text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252] w-full !text-left !justify-start !rounded-none">
                                        {subCat?.name}
                                      </Button>
                                    </Link>

                                    {subCat?.children?.length !== 0 && (
                                      <div className="submenu absolute top-[0%] left-[100%] min-w-[200px] bg-white shadow-md opacity-0  transition-all">
                                        <ul>
                                          {subCat?.children?.map(
                                            (thirdCat, index) => {
                                              return (
                                                <li
                                                  className="list-none w-full"
                                                  key={index}
                                                >
                                                  <Link
                                                    to={"/"}
                                                    className="w-full"
                                                  >
                                                    <Button className="!text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252] w-full !text-left !justify-start !rounded-none">
                                                      {thirdCat?.name}
                                                    </Button>
                                                  </Link>
                                                </li>
                                              );
                                            }
                                          )}
                                        </ul>
                                      </div>
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        )}
                      </li>
                    </>
                  );
                })}
            </ul>
          </div>

          <div className="col_3 w-[18%]">
            <p className="text-[15px] font-[500] flex items-center gap-3 mb-0 mt-0">
              <IoRocketOutline className="text-[16px]" />
              Free International Delivery
            </p>
          </div>
        </div>
      </nav>
      {/* Category panel component */}
      {catData?.length !== 0 && (
        <CategoryPanel
          openCategoryPanel={openCategoryPanel}
          isOpenCatPanel={isOpenCatPanel}
          data={catData}
        />
      )}
    </>
  );
};

export default Navigation;
