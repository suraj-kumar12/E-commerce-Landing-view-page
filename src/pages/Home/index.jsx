import React, { useContext, useEffect, useState } from "react";
import HomeSlider from "../../components/HomeSlider";
import HomeCatSlider from "../../components/CatSlider";
import { TbTruckDelivery } from "react-icons/tb";
import AdsBannerSlider from "../../components/AdsBannerSlider";
import AdsBannerSliderV2 from "../../components/AdsBannerSliderV2";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import ProductsSlider from "../../components/ProductsSlider";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import BlogItem from "../../components/BlogItem";
import HomeSliderV2 from "../../components/HomeSliderV2";
import BannerBoxV2 from "../../components/BannerBoxV2";
import { fetchDataFromApi } from "../../utils/api";
import { MyContext } from "../../App";
import ProductLoading from "../../components/productLoading";

const Home = () => {
  const [value, setValue] = useState(0);
  const [homeSlidesData, setHomeSlidesData] = useState([]);
  const [PopularProductData, setPopularProductData] = useState([]);
  const [allProductsData, setAllProductsData] = useState([]);
  const [allFeatureProductsData, setAllFeatureProductsData] = useState([]);
  const [bannerV1Data, setBannerV1Data] = useState([]);
  const [blogData, setBlogData] = useState([]);

  const context = useContext(MyContext);

  useEffect(() => {
    window.scrollTo(0, 0);
    // >>>>>>>>>>>> Banner Slides >>>>>>>>>>>>>>>>
    fetchDataFromApi("/api/homeSlides").then((res) => {
      setHomeSlidesData(res?.data || []);
    });

    // Latest Product >>>>>>>>>>>>>>>>>> All Product >>>>>>>>>>>>>.
    fetchDataFromApi("/api/product/getAllProducts").then((res) => {
      setAllProductsData(res?.products);
    });

    // Featured Product >>>>>>>>>>>>>>>>>>>>>
    fetchDataFromApi("/api/product/getAllFeaturedProducts").then((res) => {
      setAllFeatureProductsData(res?.products);
    });

    // >>>>>>>>>> banner >>>>>>>>>>>>>>>>>>
    fetchDataFromApi("/api/bannerV1").then((res) => {
      setBannerV1Data(res?.data);
    });

    fetchDataFromApi("/api/blog/get").then((res) => {
      setBlogData(res?.blog);
    });
  }, []);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // >>>>>>>>>>>>>>>>>>>>>> Category slide >>>>>>>>>>>>>>>
  useEffect(() => {
    if (context?.catData && context.catData.length > 0 && context.catData[0]?._id) {
      fetchDataFromApi(
        `/api/product/getAllProductsByCatId/${context.catData[0]._id}`
      ).then((res) => {
        if (res?.error === false) {
          setPopularProductData(res?.products);
        }
      });
    }
  }, [context?.catData]);

  const filterByCatId = (id) => {
    setPopularProductData([]);
    fetchDataFromApi(`/api/product/getAllProductsByCatId/${id}`).then((res) => {
      if (res?.error === false) {
        setPopularProductData(res?.products);
      }
    });
  };

  return (
    <>
      {/* >>>>>>>>>>>>>>>>>>>>>>>> Banner Slider 1>>>>>>>>>>>>>>>>>>>>>>  */}
      <HomeSlider
        homeSlidesData={homeSlidesData}
        setHomeSlidesData={setHomeSlidesData}
      />
      {/* >>>>>>>>>>>>>>>>>>>>> HomeCat SLider >>>>>>>>>>>>>>>>>>>>>>>  */}
      {context?.catData?.length !== 0 && (
        <HomeCatSlider data={context?.catData} />
      )}
      {/* >>>>>>>>>>>>>>>> Tab >>>>>>>>>>>>>>>>  */}
      <section className="bg-white py-5">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="leftSec">
              <h2 className="text-[20px] font-[600]">Popular Products</h2>
              <p className="text-[14px] font-[400]">
                Do not miss the current offers until the end of March.
              </p>
            </div>

            <div className="rightSec">
              <Box
                sx={{
                  maxWidth: { xs: 3200, sm: 780 },
                  bgcolor: "background.paper",
                }}
              >
                <Tabs
                  value={value}
                  onChange={handleChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  aria-label="scrollable auto tabs example"
                >
                  {context.catData?.length !== 0 &&
                    context?.catData?.map((cat, index) => {
                      return (
                        <Tab
                          label={cat?.name}
                          onClick={() => filterByCatId(cat?._id)}
                        />
                      );
                    })}
                </Tabs>
              </Box>
            </div>
          </div>
          {/* >>>>>>>>>>>>>>> Product Loading >>>>>>>>>>>>>>>>>>>> */}
          {PopularProductData?.length === 0 && <ProductLoading />}

          {/* >>>>>>>>>>>>>>>>>>> Popular Product >>>>>>>>>>>>>>>>>>>>>>  */}
          {PopularProductData?.length !== 0 && (
            <ProductsSlider item={5} data={PopularProductData} />
          )}
        </div>
      </section>
      {/* >>>>>>>>>>>>>>>>>>>> 2 Banner Images >>>>>>>>>>>>>>>>>>>>>   */}
      <section className="py-6">
        <div className="container flex gap-5">
          <div className="part1 w-[70%]">
            {allProductsData?.length === 0 && <ProductLoading />}

            {allProductsData?.length !== 0 && (
              <HomeSliderV2 data={allProductsData} />
            )}
          </div>

          <div className="part2 w-[30%] flex items-center justify-between flex-col">
            <BannerBoxV2
              info="left"
              image={
                "https://serviceapi.spicezgold.com/download/1741664496923_1737020250515_New_Project_47.jpg"
              }
            ></BannerBoxV2>
            <BannerBoxV2
              info="right"
              image={
                "https://serviceapi.spicezgold.com/download/1741664665391_1741497254110_New_Project_50.jpg"
              }
            ></BannerBoxV2>
          </div>
        </div>
      </section>
      {/* >>>>>>>>>>>>>>>>>>>>>>>>>>  Free Shipping >>>>>>>>>>>>>>>>>>>>>>>  */}
      <section className="py-4 pt-2 bg-white">
        <div className="container">
          <div className="freshShiping w-[80%] m-auto p-4 border-2 border-[red] flex items-center justify-between rounded-md mb-4">
            <div className="col1 flex items-center gap-4">
              <TbTruckDelivery className="text-[50px]" />
              <span className="text-[20px] font-[600] uppercase">
                Free Shipping
              </span>
            </div>

            <div className="col2">
              <p className="mb-0 font-[500]">
                Free Delivery Now on your First Order and over $200
              </p>
            </div>
            <div className="col3 font-bold text-[25px]">-Only $200*</div>
          </div>

          {bannerV1Data === 0 && <ProductLoading />}
          {bannerV1Data !== 0 && (
            <AdsBannerSliderV2 items={4} data={bannerV1Data} />
          )}
        </div>
      </section>
      {/* >>>>>>>>>>>>>>>>>>>>>>>... Latest Product >>>>>>>>>>>>>>>>>>>>>>>>>>>>>  */}
      <section className="py-5 pt-5 bg-white">
        <div className="container">
          <h2 className="text-[20px] font-[600]">Latest Products</h2>

          {allProductsData?.length === 0 && <ProductLoading />}

          {allProductsData?.length !== 0 && (
            <ProductsSlider item={6} data={allProductsData} />
          )}

          <AdsBannerSlider items={3} />
        </div>
      </section>
      {/* >>>>>>>>>>>>>>>>>> Featured Product >>>>>>>>>>>>>>>>>>>>>>>>>>>  */}

      <section className="py-5 pt-5 bg-white">
        <div className="container">
          <h2 className="text-[20px] font-[600]">Featured Products</h2>
          {allFeatureProductsData?.length === 0 && <ProductLoading />}
          {allFeatureProductsData?.length !== 0 && (
            <ProductsSlider item={6} data={allFeatureProductsData} />
          )}
        </div>
      </section>

      {/* >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> Blog >>>>>>>>>>>>>>>>>>>> */}
      {blogData?.length !== 0 && (
        <section className="py-5 pb-8 pt-0 bg-white blogSection">
          <div className="container">
            <h2 className="text-[20px] font-[600] mb-4">From The Blog</h2>
            {allFeatureProductsData?.length === 0 && <ProductLoading />}
            <Swiper
              slidesPerView={4}
              spaceBetween={30}
              modules={[Navigation]}
              className="blogSlider"
              navigation={true}
            >
              {blogData?.map((blog, index) => {
                return (
                  <SwiperSlide>
                    <BlogItem data={blog} />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </section>
      )}
    </>
  );
};

export default Home;
