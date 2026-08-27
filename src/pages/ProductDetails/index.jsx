import React, { useContext, useEffect, useRef, useState } from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import { Link, useParams } from "react-router-dom";
import ProductZoom from "../../components/ProductZoom";
import { Button, Rating, TextField } from "@mui/material";
import QtyBox from "../../components/QtyBox";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { IoIosGitCompare } from "react-icons/io";
import ProductsSlider from "../../components/ProductsSlider";
import ProductDetailsComponent from "../../components/ProductDetails";
import { fetchDataFromApi } from "../../utils/api";
import CircularProgress from "@mui/material/CircularProgress";
import Reviews from "./reviews";
import { MyContext } from "../../App";

const ProductDetails = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [productData, setProductData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [reviewCount, setReviewCount] = useState(0);
  const [reviewData, setReviewData] = useState([]);
  const [relatedProductData, setRelatedProductData] = useState([]);

  const context = useContext(MyContext);

  const { id } = useParams();
  const reviewSec = useRef();

  useEffect(() => {
    fetchDataFromApi(`/api/user/getReviews?productId=${id}`).then((res) => {
      if (res?.error === false) {
        setReviewData(res?.reviews);
        setReviewCount(res?.reviews?.length);
      }
    });
  }, [reviewCount]);

  useEffect(() => {
    setIsLoading(true);
    fetchDataFromApi(`/api/product/${id}`).then((res) => {
      if (res?.error === false) {
        setProductData(res?.product);
        fetchDataFromApi(
          `/api/product/getAllProductsBySubCatId/${res?.product?.subCatId}?limit=10`
        ).then((res) => {
          if (res?.error === false) {
            const filteredProducts = res?.products?.filter(
              (item) => item._id !== id
            );
            setRelatedProductData(filteredProducts);
          }
        });
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
        setIsLoading(false);
      }
    });

    window.scrollTo(0, 0);
  }, [id]);

  const gotoReviews = () => {
    window.scrollTo({
      top: reviewSec.current.offsetTop - 80,
      behavior: "smooth",
    });

    setActiveTab(1);
  };

  return (
    <>
      <div className="py-5">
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
            <Link
              underline="hover"
              color="inherit"
              to="/material-ui/getting-started/installation/"
              className="link transition"
            >
              Cropped Satin Bomber jacket
            </Link>
          </Breadcrumbs>
        </div>
      </div>

      <section className="bg-white py-5">
        {isLoading === true ? (
          <div className="flex items-center justify-center min-h-[300px]">
            <CircularProgress />
          </div>
        ) : (
          <>
            <div className="container flex items-center gap-8">
              <div className="productZoomContainer w-[40%]">
                <ProductZoom images={productData?.images} />
              </div>

              <div className="productContent w-[60%] pr-10 pl-10">
                <ProductDetailsComponent
                  item={productData}
                  reviewCount={reviewCount}
                  gotoReviews={gotoReviews}
                />
              </div>
            </div>

            <div className="container pt-10">
              <div className="flex items-center gap-8 mb-5">
                <span
                  className={`link text-[17px] font-[500] cursor-pointer ${
                    activeTab === 0 && "text-primary-500"
                  }`}
                  onClick={() => setActiveTab(0)}
                >
                  Description
                </span>

                <span
                  className={`link text-[17px] font-[500] cursor-pointer ${
                    activeTab === 1 && "text-primary-500"
                  }`}
                  onClick={() => setActiveTab(1)}
                  ref={reviewSec}
                >
                  Review({reviewCount})
                </span>
              </div>

              {activeTab === 0 && (
                <div className="shadow-md w-full py-5 px-8 rounded-md">
                  {productData?.description}
                </div>
              )}

              {activeTab === 1 && (
                <div className="shadow-md w-[80%] py-5 px-8 rounded-md">
                  {productData?.length !== 0 && (
                    <Reviews
                      productId={productData?._id}
                      setReviewCount={setReviewCount}
                    />
                  )}
                </div>
              )}
            </div>

            {relatedProductData?.length > 0 && (
              <div className="container pt-8 ">
                <h2 className="text-[20px] font-[600]">Latest Products</h2>
                <ProductsSlider item={6} data={relatedProductData} />
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
};

export default ProductDetails;
