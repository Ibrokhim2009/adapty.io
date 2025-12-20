import { sdkData } from "@/constants/sdkicon";
import React from "react";
import CustomText from "../ui/CostomText";

function SDKicon() {
  const totalItems = sdkData?.length || 0;

  const getSpanClasses = (index) => {
    let classes = "";

    // Для 2 колонок (mobile)
    const remainingIn2 = totalItems % 2;
    if (remainingIn2 === 1 && index === totalItems - 1) {
      classes += "col-span-2 ";
    }

    // Для 3 колонок (md)
    const remainingIn3 = totalItems % 3;
    if (remainingIn3 === 1 && index === totalItems - 1) {
      classes += "md:col-span-3 ";
    } else if (remainingIn3 === 2 && index >= totalItems - 2) {
      classes += "md:col-span-3 lg:col-span-1 ";
    }

    // Для 4 колонок (lg)
    const remainingIn4 = totalItems % 4;
    if (remainingIn4 === 1 && index === totalItems - 1) {
      classes += "lg:col-span-4 xl:col-span-1 ";
    } else if (remainingIn4 === 2 && index >= totalItems - 2) {
      classes += "lg:col-span-2 xl:col-span-1 ";
    } else if (remainingIn4 === 3 && index >= totalItems - 3) {
      classes += "lg:col-span-1 ";
    }

    // Для 5 колонок (xl)
    const remainingIn5 = totalItems % 5;
    if (remainingIn5 === 1 && index === totalItems - 1) {
      classes += "xl:col-span-5 ";
    } else if (remainingIn5 === 2 && index >= totalItems - 2) {
      classes += "xl:col-span-5 2xl:col-span-2 ";
    } else if (remainingIn5 === 3 && index >= totalItems - 3) {
      classes += "xl:col-span-1 ";
    } else if (remainingIn5 === 4 && index >= totalItems - 4) {
      classes += "xl:col-span-1 ";
    }

    return classes;
  };

  return (
    <div className="bg-[#1a1a1a] pt-[62px] pb-[91px]">
      <div className="max-w-[1100px] w-full mx-auto px-4">
        <h1 className="text-4xl font-semibold text-white text-center mb-10 leading-tight">
          Get the SDK for your platform
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1">
          {sdkData?.map((sdk, index) => (
            <div
              key={index}
              className={`
                cursor-pointer
                relative overflow-hidden group
                flex items-center justify-center flex-col
                h-[152px] w-full rounded-lg
                [@media(max-width:355px)]:flex-row
                border border-[#333333] bg-[#1a1a1a]  
                transition-all duration-300
                hover:bg-[#0f0f0f]
                ${getSpanClasses(index)}
              `}
            >
              {/* Background image (opacity only here) */}
              <div
                className="
                  absolute left-0 top-0
                  sm:h-[152px] h-[100px] w-full
                  opacity-50
                  transition-opacity duration-300
                  group-hover:opacity-100
                  overflow-hidden
                "
              >
                <div
                  className="
                    h-full
                    opacity-20
                    transition-transform duration-300
                    origin-left
                    group-hover:scale-x-[0.9]
                  "
                  style={{
                    backgroundImage: `url(${sdk.backgroundImg})`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "-4rem 0.5rem",
                    backgroundSize: "142px",
                  }}
                />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center justify-center">
                <img className={sdk.className} src={sdk.img} alt={sdk.text} />

                <CustomText
                  text={sdk.text}
                  textClassName="text-sm text-center"
                  className="
                    text-white font-normal mt-2
                    ml-4
                    transition-transform duration-300
                    group-hover:-translate-x-2
                  "
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SDKicon;
