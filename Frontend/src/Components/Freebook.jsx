import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import list from "../data/list.json";
import Card from "./Card";

function Freebook() {
  const filterbook = list.filter(
    (item) => item.category === "Free"
  );

  return (
    <>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 ">
    <div className="max-w-screen-2xl mx-auto px-4 my-10">
      <h1 className="text-2xl font-semibold mb-3">
        Free Books Courses
      </h1>

      <p className="mb-6 text-gray-600">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        Accusantium veritatis alias pariatur ad dolor repudiandae eligendi
        corporis nulla non suscipit, iure neque earum?
      </p>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          1024: { slidesPerView: 3 },
          640: { slidesPerView: 2 },
          0: { slidesPerView: 1 }
        }}
      >
        {filterbook.map((book) => (
          <SwiperSlide key={book.id}>
            <Card book={book} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    </div>
    </>
  );
}

export default Freebook;
