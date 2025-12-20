import React from "react";
import star from "@/assets/home/star.svg";
import { achievmentsData } from "@/constants/achievments";

function Achievement() {
  return (
    <div className="bg-[#f8f4f2] w-full px-[28px] py-[74px] md:py-[100px]">
      <div className="max-w-[1100px] mx-auto w-full">
        <h1 className="md:text-4xl text-[28px] sm:text-3xl leading-[100%] font-semibold text-[#111111] text-center mb-[2rem] leading-[100%] md:mb-[4.5rem]">
          Trusted for usability and customer service
        </h1>

        <div className="flex justify-center flex-wrap gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <img
              key={index}
              src={star}
              alt="star"
              className="w-5 h-5 opacity-50"
            />
          ))}
          <p className="text-gray-500 ml-5">Based on 500+ reviews</p>
        </div>
        <div className="flex items-center flex-wrap justify-center gap-3 mt-3">
          {achievmentsData?.map((item, index) => (
            <img src={item} className="w-[100px] h-[130px]" alt="" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Achievement;
