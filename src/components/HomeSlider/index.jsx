import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import { Navigation, Autoplay, EffectFade } from "swiper/modules";

const HomeSlider = (props) => {
  return (
    <>
      <div className="homeSlider py-4">
        <div className="container">
          <Swiper
            navigation={true}
            modules={[Navigation, Autoplay, EffectFade]}
            className="sliderHome"
            // spaceBetween={30}
            // loop={true}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
          >
            {props?.homeSlidesData?.length !== 0 &&
              props?.homeSlidesData?.map((slide, index) => {
                return (
                  <SwiperSlide key={index}>
                    <div className="item rounded-3xl overflow-hidden Banner-slide-img">
                      <img
                        src={slide?.images[0]}
                        alt="damage"
                        className="w-full"
                      />
                    </div>
                  </SwiperSlide>
                );
              })}
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default HomeSlider;
