import { delevopersData } from "@/constants/developers";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

function Developers() {
  return (
    <section className="bg-[#1a1a1a] py-12 md:py-20 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <h2 className=" text-3xl sm:text-4xl lg:text-5xl leading-[140%] font-medium text-white mb-12 lg:mb-20">
          Developers from all kind of apps move to Adapty to grow their revenue
        </h2>

        <div className="relative w-full">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectFade]}
            spaceBetween={50}
            slidesPerView={1}
            navigation={true}
            pagination={{ clickable: true, type: "bullets" }}
            autoplay={{ delay: 10000, disableOnInteraction: false }}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop={true}
            className="mySwiper !pb-16 lg:!pb-0" 
          >
            {delevopersData?.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="grid grid-cols-1 min-h-[700px] lg:min-h-[800px] lg:grid-cols-2 gap-9 items-center max-w-[1100px] mx-auto">
                  <div className="flex justify-center">
                    <img
                      src={item?.img}
                      alt={item?.name}
                      className="max-w-full h-auto rounded-2xl object-cover shadow-2xl max-h-[500px]"
                    />
                  </div>
                  <div className=" max-w-[530px] mx-auto lg:text-left">
                    <p className="text-md sm:text-xl lg:text-2xl leading-relaxed text-white mb-8 lg:mb-12">
                      {item?.text}
                    </p>

                    <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-2">
                      {item?.name}
                    </h3>

                    <p className="text-base lg:text-lg text-[#b3b3b3] mb-8">
                      {item?.direction}
                    </p>

                    <img
                      src={item?.logo}
                      alt={`${item?.name}'s company logo`}
                      className="h-10 lg:h-12 w-auto lg:mx-0"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Developers;
