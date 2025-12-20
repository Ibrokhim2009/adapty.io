import { cardInfo, cardInfoShimmerImages } from "@/constants/cardInfo";
import React, { useEffect, useState, useRef } from "react";
import CustomText from "../ui/CostomText";
import { MoveDown, Quote } from "lucide-react";

const ACTIVE_COUNT = 22;
const STEP_DELAY = 150;

function CardInfo() {
  const [activeIndex, setActiveIndex] = useState(null);
  const containerRef = useRef(null);
  const animationStarted = useRef(false);

  useEffect(() => {
    if (!cardInfoShimmerImages?.length || !containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !animationStarted.current) {
          animationStarted.current = true;

          const indexes = [...cardInfoShimmerImages.keys()]
            .sort(() => Math.random() - 0.5)
            .slice(0, ACTIVE_COUNT);

          indexes.forEach((idx, i) => {
            setTimeout(() => {
              setActiveIndex(idx);

              if (i === indexes.length - 1) {
                setTimeout(() => {
                  setActiveIndex(null);
                }, STEP_DELAY + 200);
              }
            }, STEP_DELAY * i);
          });

          setTimeout(() => {
            setActiveIndex(null);
          }, STEP_DELAY * indexes.length + 1000);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
    };
  }, [cardInfoShimmerImages]);

  return (
    <div className="max-w-[1400px] px-6 py-[100px] md:py-32 w-full mx-auto">
      <div className="space-y-10 lg:space-y-20">
        {cardInfo?.map((item, index) => (
          <div
            className={`flex flex-col md:flex-row items-center justify-center gap-8 md:gap-8 lg:gap-20 ${
              item?.reverse ? "md:flex-row-reverse" : ""
            }`}
            key={index + 1}
          >
            <div className="w-full md:max-w-[520px] space-y-2 text-left">
              <h1 className="text-3xl sm:text-3xl md:text-3xl lg:text-5xl font-semibold leading-tight">
                {item?.title}
              </h1>
              <p className="text-sm lg:text-lg tracking-wide text-gray-700">
                {item?.description}
              </p>
              <CustomText
                isIconVisible={true}
                className="inline-flex group mb-3 lg:mb-6 hover:text-custom-purple-hover justify-center md:justify-start gap-1"
                text={item?.customButtonText}
              />
              <div className="p-4 lg:p-6 border-[2px] relative border-solid rounded-xl border-[#d9d9d9]">
                <div className="absolute transform rotate-180 -top-3 bg-white px-1 left-10 -translate-x-1/2 md:translate-x-0">
                  <Quote className="w-6 h-6" />
                </div>
                {item?.companyName ? (
                  <div className="flex mb-3 lg:mb-5 items-center justify-start gap-3">
                    <img
                      className="w-12 h-12 rounded-lg"
                      src={item?.cardLogo}
                      alt=""
                    />
                    <div>
                      <h4 className="font-semibold">{item?.companyName}</h4>
                      <span className="text-sm text-[rgba(0,0,0,0.6)]">
                        {item?.companyDirection}
                      </span>
                    </div>
                  </div>
                ) : (
                  <img
                    className="h-8 mb-5 md:mx-0"
                    src={item?.cardLogo}
                    alt=""
                  />
                )}
                <p className="mb-5 text-lg md:text-sm lg:text-xl leading-[135%] font-medium">
                  {item?.cardText}
                </p>
                <div className="flex items-center justify-start gap-3">
                  <img
                    className="w-10 h-10 rounded-full"
                    src={item?.cardPersonAvatar}
                    alt=""
                  />
                  <div>
                    <h4 className="font-semibold">{item?.cardPersonName}</h4>
                    <p className="text-sm text-[rgba(0,0,0,0.6)]">
                      {item?.cardPersonRole}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{ background: item?.imgBg }}
              className="w-full md:max-w-[600px] rounded-xl overflow-hidden"
            >
              <img src={item?.img} alt="" className="w-full h-auto" />
            </div>
          </div>
        ))}

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-20">
          <div className="w-full max-w-[520px] space-y-2 text-left">
            <h1 className="text-3xl sm:text-3xl md:text-3xl lg:text-5xl font-semibold leading-tight">
              Boost app revenue fast with web funnels
            </h1>
            <p className="text-sm lg:text-lg tracking-wide text-gray-700">
              Build and launch web-to-app funnels, integrate payments, optimize
              with A/B testing and scale globally — all in one platform, no
              coding needed.
            </p>
            <CustomText
              className="inline-flex group hover:text-custom-purple-hover justify-start gap-1"
              isIconVisible={true}
              text="Explore FunnelFox"
            />
          </div>
          <div className="w-full max-w-[600px]">
            <img
              className="w-full h-auto rounded-xl"
              src="https://adapty.io/assets/uploads/2025/04/funnelfox-feature@2x.webp"
              alt="FunnelFox feature"
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse items-center justify-center gap-8 lg:gap-20">
          <div className="w-full max-w-[520px] space-y-2 text-left">
            <h1 className="text-3xl sm:text-3xl md:text-3xl lg:text-5xl font-semibold leading-tight">
              Sync purchase data with other services
            </h1>
            <p className="text-sm lg:text-lg tracking-wide text-gray-700">
              Forward subscription events to analytics and attribution services
              without coding.
            </p>
            <CustomText
              isIconVisible={true}
              className="inline-flex group mb-6 hover:text-custom-purple-hover justify-start gap-1"
              text="Explore integrations"
            />
            <div className="p-3 lg:p-6 border-[2px] relative border-solid rounded-xl border-[#d9d9d9]">
              <div className="absolute transform rotate-180 -top-3 bg-white px-1 left-10 -translate-x-1/2 md:translate-x-0">
                <Quote className="w-6 h-6" />
              </div>

              <img
                className="h-8 mb-5 mt-2 md:mx-0"
                src="https://adapty.io/assets/uploads/2023/12/logo-bickster.png"
                alt=""
              />

              <p className="mb-5 text-lg md:text-sm lg:text-xl leading-[135%] font-medium">
                “They have a great external API that makes it easy to pass
                related events to other analytics tools such as Amplitude and
                Mixpanel.”
              </p>
              <div className="flex items-center justify-start gap-3">
                <img
                  className="w-10 h-10 rounded-full"
                  src="https://adapty.io/assets/uploads/2024/01/avatar-chris-bick.webp"
                  alt=""
                />
                <div>
                  <h4 className="font-semibold">Chris Bick</h4>
                  <p className="text-sm text-[rgba(0,0,0,0.6)]">
                    Founder and CEO
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={containerRef}
            className="w-full max-w-[600px] text-center p-8 md:p-11 flex flex-col items-center justify-center gap-4 bg-[#4aa3b5] rounded-xl"
          >
            <span className="py-2 font-semibold px-6 bg-white rounded-md text-base lg:text-lg">
              In-app-purchase events
            </span>
            <MoveDown className="w-8 h-8 text-white" />
            <img
              src="https://adapty.io/assets/uploads/2023/12/adapty-logo-white.svg"
              className="h-10"
              alt="Adapty logo"
            />
            <MoveDown className="w-8 h-8 text-white" />
            <div className="grid grid-cols-3 md:grid-cols-4 w-full gap-1">
              {cardInfoShimmerImages.map((image, index) => {
                const isActive = activeIndex === index;
                const totalItems = cardInfoShimmerImages.length;

                // Функция для определения центрирования на разных breakpoints
                const getCenterClasses = () => {
                  let classes = "";

                  // Для 2 колонок (mobile)
                  const remainderIn2 = totalItems % 2;
                  // Для 3 колонок (sm)
                  const remainderIn3 = totalItems % 3;
                  if (remainderIn3 === 1 && index === totalItems - 1) {
                    classes += "col-start-2 col-span-1 max-w-full ";
                  } else if (remainderIn3 === 2) {
                    if (index === totalItems - 2) {
                      classes +=
                        "col-start-1 col-span-3 max-w-[33.333%] mx-auto justify-self-end ";
                    }
                    if (index === totalItems - 1) {
                      classes +=
                        "col-start-1 col-span-3 max-w-[33.333%] mx-auto justify-self-start ";
                    }
                  }

                  // Для 4 колонок (md)
                  const remainderIn4 = totalItems % 4;
                  if (remainderIn4 === 1 && index === totalItems - 1) {
                    classes += "md:col-start-2 md:col-span-1 md:max-w-full ";
                  } else if (remainderIn4 === 2) {
                    if (index === totalItems - 2) {
                      classes += "md:col-start-2 md:col-span-1 ";
                    }
                    if (index === totalItems - 1) {
                      classes += "md:col-start-3 md:col-span-1 ";
                    }
                  } else if (remainderIn4 === 3) {
                    if (index === totalItems - 3) {
                      classes +=
                        "md:col-start-1 md:col-span-4 md:max-w-[25%] md:mx-auto md:justify-self-end md:mr-[8.333%] ";
                    }
                    if (index === totalItems - 2) {
                      classes +=
                        "md:col-start-1 md:col-span-4 md:max-w-[25%] md:mx-auto ";
                    }
                    if (index === totalItems - 1) {
                      classes +=
                        "md:col-start-1 md:col-span-4 md:max-w-[25%] md:mx-auto md:justify-self-start md:ml-[8.333%] ";
                    }
                  }

                  return classes;
                };

                return (
                  <div
                    key={index}
                    className={`
          w-full aspect-square bg-white
          flex items-center justify-center
          rounded-sm
          group
          cursor-pointer
          h-[50px]
          transition-all duration-200
          ${isActive ? "shadow-[inset_0_0_32px_rgba(74,163,181,0.6)]" : ""}
          hover:shadow-[inset_0_0_32px_rgba(74,163,181,0.6)]
          ${getCenterClasses()}
        `}
                  >
                    <img
                      src={image}
                      alt=""
                      className={`
            w-[70%] object-contain
            transition-all duration-200
            group-hover:scale-110
            ${isActive ? "grayscale-0 scale-110" : "grayscale"}
            group-hover:grayscale-0
          `}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardInfo;
