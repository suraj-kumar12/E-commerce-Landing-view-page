import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";

const HomeCatSlider = (props) => {
  return (
    <div className="homeCatSlider">
      <div className="container py-6">
        {/* <h1>this is the CatSlider</h1> */}
        <Swiper
          slidesPerView={7}
          spaceBetween={30}
          modules={[Navigation]}
          className="mySwiper"
          navigation={true}
        >
          {props?.data?.map((cat, index) => {
            return (
              <SwiperSlide key={index}>
                <Link to="/">
                  <div className="item py-8 px-3 bg-white rounded-sm text-center flex items-center justify-center flex-col shadow-2xl">
                    <img
                      src={cat?.images[0]}
                      alt=""
                      className="w-[60px] transition-all"
                    />
                    <h3 className="text-[15px] font-[500] mt-3">{cat?.name}</h3>
                  </div>
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default HomeCatSlider;
