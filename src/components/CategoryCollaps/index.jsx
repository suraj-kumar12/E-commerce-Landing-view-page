import React, { useState } from "react";

import Button from "@mui/material/Button";

import { FaRegMinusSquare, FaRegPlusSquare } from "react-icons/fa";
import { Link } from "react-router-dom";

const CategoryCollaps = (props) => {
  const [submenuIndex, setSubmenuIndex] = useState(null);
  const [innersubmenuIndex, setInnersubmenuIndex] = useState(null);

  const openSubmenu = (index) => {
    if (submenuIndex === index) {
      setSubmenuIndex(null);
    } else setSubmenuIndex(index);
  };

  const openInnerSubmenu = (index) => {
    if (innersubmenuIndex === index) {
      setInnersubmenuIndex(null);
    } else {
      setInnersubmenuIndex(index);
    }
  };
  return (
    <>
      <div className="scroll">
        <ul className="w-full">
          {props?.data?.length !== 0 &&
            props?.data?.map((cat, index) => {
              return (
                <li
                  className="list-none flex items-center relative flex-col"
                  key={index}
                >
                  <Link to={"/"} className="w-full">
                    <Button className="w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.8)]">
                      {cat?.name}
                    </Button>
                  </Link>

                  {submenuIndex === index ? (
                    <FaRegMinusSquare
                      className="absolute right-4 top-[10px] cursor-pointer"
                      onClick={() => openSubmenu(index)}
                    />
                  ) : (
                    <FaRegPlusSquare
                      className="absolute right-4 top-[10px] cursor-pointer"
                      onClick={() => openSubmenu(index)}
                    />
                  )}

                  {submenuIndex === index && (
                    <ul className="submenu w-full pl-3">
                      {cat?.children?.length !== 0 &&
                        cat?.children?.map((subCat, index) => {
                          return (
                            <>
                              <li className="list-none relative" key={index}>
                                <Link to={"/"} className="w-full">
                                  <Button className="w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.8)]">
                                    {subCat?.name}
                                  </Button>
                                </Link>
                                {innersubmenuIndex === index ? (
                                  <FaRegMinusSquare
                                    className="absolute right-4 top-[10px] cursor-pointer"
                                    onClick={() => openInnerSubmenu(index)}
                                  />
                                ) : (
                                  <FaRegPlusSquare
                                    className="absolute right-4 top-[10px] cursor-pointer"
                                    onClick={() => openInnerSubmenu(index)}
                                  />
                                )}

                                {innersubmenuIndex === index && (
                                  <ul className="submenu w-full pl-3">
                                    {subCat?.children?.length !== 0 &&
                                      subCat?.children?.map(
                                        (thirdCat, index) => {
                                          return (
                                            <>
                                              <li
                                                className="list-none relative mb-1"
                                                key={index}
                                              >
                                                <Link
                                                  to={"/"}
                                                  className="link transition w-full !text-left !justify-start !px-3 text-[14px] "
                                                >
                                                  {thirdCat?.name}
                                                </Link>
                                              </li>
                                            </>
                                          );
                                        }
                                      )}
                                  </ul>
                                )}
                              </li>
                            </>
                          );
                        })}
                    </ul>
                  )}
                </li>
              );
            })}
        </ul>
      </div>
    </>
  );
};

export default CategoryCollaps;
