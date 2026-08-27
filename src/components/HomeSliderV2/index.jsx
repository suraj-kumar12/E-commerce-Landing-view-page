import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { EffectFade, Navigation, Pagination, Autoplay } from "swiper/modules";
import { Button } from "@mui/material";

const HomeSliderV2 = (props) => {
  return (
    <>
      <Swiper
        loop={true}
        effect={"fade"}
        navigation={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        className="homeSliderV2"
      >
        {props?.data?.map((item, index) => {
          if (item?.isDisplayOnHomeBanner === true) {
            return (
              <>
                <SwiperSlide key={index}>
                  <div className="item w-full rounded-md overflow-hidden relative">
                    <img
                      src={item?.bannerimages[0]}
                      className="w-full h-[500px] object-cover"
                    />

                    <div className="info absolute top-0 -right-[100%] w-[50%] h-[100%]  opacity-0  z-50 p-8 flex items-center flex-col justify-center transition-all ">
                      <h4 className="text-[18px] font-[500] w-full text-left mb-3 relative -right-[100%] opacity-0 ">
                        {item?.bannerTitleName}
                      </h4>

                      <h2 className="text-[35px] font-[700] w-full text-left relative -right-[100%] opacity-0 ">
                        {item?.name}
                      </h2>

                      <h3 className="flex items-center gap-3 text-[18px] font-[500] w-full text-left mt-3 mb-3 relative -right-[100%] opacity-0">
                        Starting At Only
                        <span className="text-primary-500 text-[30px] font-[700]">
                          &#8377;{item?.price}
                        </span>
                      </h3>

                      <div className="w-full relative -bottom-[100%] opacity-0 btn_">
                        <Button className="btn-org">Shop Now</Button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              </>
            );
          }
        })}
      </Swiper>
    </>
  );
};

export default HomeSliderV2;
