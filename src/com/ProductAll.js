import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./styles.css";

// import required modules
import { EffectFade, Navigation, Pagination, Autoplay } from "swiper/modules";

const ProductAll = ({ data, Card }) => {
  let electric = data.filter((item) => item.list === "e");
  let bass = data.filter((item) => item.list === "b");
  let acc = data.filter((item) => item.list === "a");
  return (
    <div className="home">
      <Swiper
        spaceBetween={30}
        effect="fade"
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src="/img/b1.png" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/b2.png" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/b3.png" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/b4.png" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/b5.png" />
        </SwiperSlide>
      </Swiper>
      <div className="productWrap">
        <h2 className="productTitle">Electric Guitar</h2>
        <ul>
          {electric.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </ul>

        <h2 className="productTitle">Bass Guitar</h2>
        <ul>
          {bass.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </ul>

        <h2 className="productTitle">Acc</h2>
        <ul>
          {acc.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductAll;
