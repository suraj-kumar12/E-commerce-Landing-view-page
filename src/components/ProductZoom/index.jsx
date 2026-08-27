import React, { useRef, useState } from "react";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { Navigation } from "swiper/modules";

const ProductZoom = (props) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const zoomSliderBig = useRef();
  const zoomSliderSml = useRef();

  const goto = (index) => {
    setSlideIndex(index);
    zoomSliderSml.current.swiper.slideTo(index);
    zoomSliderBig.current.swiper.slideTo(index);
  };

  return (
    <>
      <div className="flex gap-3">
        {/* .........vertical image ............w-[15%] ........ */}
        <div className="slider w-[15%]">
          <Swiper
            ref={zoomSliderSml}
            direction={"vertical"}
            slidesPerView={4}
            spaceBetween={0}
            modules={[Navigation]}
            className="zoomProductSliderThumbs h-[500px] overflow-hidden"
            navigation={true}
          >
            {props?.images?.map((item, index) => {
              return (
                <SwiperSlide>
                  <div
                    className={`item rounded-md overflow-hidden cursor-pointer group ${
                      slideIndex === 1 ? "opacity-100" : "opacity-30"
                    }`}
                    onClick={() => goto(index)}
                  >
                    <img
                      src={item}
                      alt=""
                      className="w-full transition-all group-hover:scale-105"
                    />
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
        {/* ...........main img ..............w-[85%].......... */}
        <div className="zoomContainer w-[85%] h-[500px] overflow-hidden">
          <Swiper
            // direction={"vertical"}
            ref={zoomSliderBig}
            slidesPerView={1}
            spaceBetween={0}
            navigation={false}
          >
            {props?.images?.map((item, index) => {
              return (
                <SwiperSlide key={index}>
                  <InnerImageZoom zoomType="hover" zoomScale={1} src={item} />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default ProductZoom;
