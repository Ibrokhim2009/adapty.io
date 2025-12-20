import { ChevronRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CustomText from "../ui/CostomText";

function Hero() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const images = [
    "https://adapty.io/assets/uploads/2024/01/logo-feeld-gray.svg",
    "https://adapty.io/assets/uploads/2024/01/logo-bumble-gray.svg",
    "https://adapty.io/assets/uploads/2025/02/weewoo.svg",
    "https://adapty.io/assets/uploads/2025/02/AppNation.webp",
    "https://adapty.io/assets/uploads/2025/02/almus.svg",
    "https://adapty.io/assets/uploads/2024/01/logo-text-impala-studios-gray.svg",
    "https://adapty.io/assets/uploads/2024/01/logo-hubx-gray.svg",
  ];
  return (
    <div
      className={` bg-[#f8f4f2] ${
        isScrolled
          ? "mt-[58px] lg:mt-[68px] xl:mt-[100px]"
          : "mt-24 xl:mt-[100px] lg:mt-[68px]"
      } overflow-hidden`}
    >
      <div className="max-w-[1160px] mx-auto flex md:flex-row flex-col items-start">
        <div className="md:pt-16 pt-10 lg:w-full max-w-[612px] md:mx-0 mx-auto md:max-w-[500px] w-full md:w-[50%] pb-[91px] px-5 lg:px-11">
          <div className="flex mb-3 justify-center md:mx-0 mx-auto md:justify-start gap-3 pl-[6px] py-[5px] max-w-[280px] md:max-w-[300px] items-center bg-white rounded-4xl ">
            <p className="px-[10px] font-semibold h-5 text-sm text-custom-purple bg-[#e3d8f9] rounded-4xl">
              Ebook
            </p>
            <span
              className={
                "text-custom-purple  font-semibold text-[12px] lg:text-sm rounded-lg flex items-center gap-2 cursor-pointer border-custom-purple-hover hover:border-custom-purple hover:text-custom-purple group"
              }
            >
              $100K playbook | download{" "}
              <ChevronRight
                className="w-4 group-hover:translate-x-0 mt-1 -translate-x-1
          transition-all h-4 ml-1"
              />
            </span>
          </div>
          <h1 className="gradient-text my-3 md:text-start text-center lg:text-start text-5xl lg:text-6xl font-bold">
            Revenue management for in-app purchases
          </h1>

          <p className="text-[#666666] text-center md:text-start my-3 md:text-sm lg:text-[18px]">
            Save months on integrating subscriptions and double your app revenue
            with paywall management.
          </p>
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row md:flex-col lg:flex-row mt-3 mx-auto sm:max-w-[500px] max-w-[312px] w-full justify-start sm:justify-center md:justify-start  md:items-start lg:items-center ">
            <div className="flex pl-3 w-full justify-between bg-white rounded-md w-full border p-1 border-[0px_0px_0px_#867deb]">
              <input
                type="text"
                className="border-0 w-full outline-0"
                placeholder="Email address"
              />
              <Button
                className="
                  lg:h-11
                  md:h-9
                   rounded-md
                  group
                  cursor-pointer
                  bg-custom-purple
                  hover:bg-custom-purple-hover
                  shadow-[0_4px_12px_rgba(103,32,255,0.25)]
                  hover:shadow-[0_6px_18px_rgba(103,32,255,0.35)]
                  transition-shadow
                "
              >
                Start for free{" "}
                <ChevronRight
                  className="w-4 group-hover:translate-x-0 -translate-x-1
                        transition-all h-4 ml-1"
                />
              </Button>
            </div>
            <CustomText
              text="Book a demo"
              textClassName="flex"
              className="flex text-sm justify-start sm:mx-0 mx-auto gap-1 text-custom-purple whitespace-nowrap"
            />
          </div>
        </div>

        <div className="relative z-50 w-full min-w-[400px] min-h-[500px]">
          {/* Малая картинка (слева) */}
          <img
            className="
      absolute
      z-20
      max-w-[200px]
      left-[30px]
      top-1/2
      -translate-y-1/2
    "
            src="https://adapty.io/assets/uploads/2025/02/adapty-paywall-demo-preview@2x.webp"
            alt=""
          />

          {/* Большая картинка (справа) */}
          <img
            className="
            min-h-[460px]
      absolute
      max-w-full
      -right-48
      top-1/2
      -translate-y-1/2
    "
            src="https://adapty.io/assets/uploads/2025/02/adapty-overview@1.5x.webp"
            alt=""
          />
        </div>
      </div>
      <div className="flex items-center px-[28px] md:mt-0 mt-16 sm:mt-0 py-[41px] justify-center flex-col">
        <h1 className="text-gray-500 text-sm sm:max-w-full max-w-[250px] text-center font-medium mb-[1rem]">
          Trusted by 15,000+ apps and the world's largest app publishers
        </h1>
        <div className="flex flex-wrap items-center gap-[1.2rem] max-w-[650px] justify-center">
          {images?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Logo ${index + 1}`}
              className="max-h-[20px] md:max-h-[30px] h-auto mx-2 fill-gray-500 grayscale opacity-70"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;
