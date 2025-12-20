"use client";

import { caseData } from "@/constants/caseStudies";
import React, { useState, useEffect } from "react";
import CustomText from "../ui/CostomText";

function CaseStudies() {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Устанавливаем начальную ширину
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Определяем, применяем ли ограничение на 8 элементов
  // sm: 640px — 1023px → 2 колонки
  const isTwoColumns = windowWidth >= 640 && windowWidth < 1024;
  const displayedData = isTwoColumns ? caseData?.slice(0, 8) : caseData;

  return (
    <section className="py-[80px] md:py-[100px] px-6">
      <div className="max-w-[1200px] w-full mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-center mb-10 lg:mb-16">
          Read the real cases of our customers
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayedData?.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-between border border-[#e6e6e6] p-5 sm:p-6 rounded-xl bg-white hover:shadow-lg transition-shadow duration-300"
            >
              <div>
                <div className="flex gap-4 items-center mb-4 lg:mb-6">
                  <img
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex-shrink-0"
                    src={item?.img}
                    alt=""
                  />
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold leading-tight">
                      {item?.casename}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#808080] mt-1">
                      {item?.caseDirection}
                    </p>
                  </div>
                </div>

                <h2
                  style={{ color: item?.textColor }}
                  className="mb-2 font-bold text-lg sm:text-xl lg:text-2xl leading-tight"
                >
                  {item?.title}
                </h2>

                <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
                  {item?.desc}
                </p>
              </div>

              <div className="mt-6 lg:mt-8">
                <button className="flex items-center justify-center w-full py-2 lg:py-3 border border-[#cccccc] rounded-lg group hover:border-custom-purple hover:bg-custom-purple-opacity transition-all duration-300">
                  <CustomText
                    text="Read more"
                    className="gap-2 group-hover:text-custom-purple-hover"
                    textIconClassName="group-hover:stroke-custom-purple-hover"
                    textClassName="font-semibold text-sm sm:text-base"
                    isIconVisible={true}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 lg:mt-16 flex justify-center">
          <CustomText
            text="Read all cases"
            textClassName="font-semibold text-base sm:text-lg"
            className="hover:text-custom-purple gap-3"
            isIconVisible={true}
          />
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;
