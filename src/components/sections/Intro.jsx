import { introCards } from "@/constants/intro";
import React from "react";
import CustomText from "../ui/CostomText";

function Intro() {
  return (
    <div className="md:py-[82px] py-[72px] px-[26px] md:px-[28px]">
      <div className="max-w-[1100px] flex items-center justify-center flex-col mx-auto w-full">
        <h1 className="md:text-4xl text-[28px] sm:text-3xl leading-[100%] font-semibold text-[#111111] text-center max-w-[871px] mb-[2rem] lg:mb-[4.5rem]">
          Help your team run the mobile subscription business. Faster and
          cheaper.
        </h1>
        <div className="flex md:flex-row flex-col items-center gap-6 justify-between">
          {introCards?.map((card, index) => (
            <div className="bg-[#faf9fc] w-full flex flex-col gap-2 rounded-lg" key={index}>
              <img src={card?.img} alt="" className="w-full"/>
              <CustomText isIconVisible={true} textClassName="text-lg md:text-sm lg:text-lg" className="text-center flex items-center justify-center gap-1" text={card?.text} />
              <div className="lg:p-[30px] p-[19px] flex items-center flex-wrap gap-2 justify-center pt-0">
                {card?.elements?.map((elements, idx) => (
                    <p key={idx + 1} className="p-1 px-2 md:px-3 md:text-start font-medium text-[gray] text-center text-[10px] bg-white rounded-full">
                        {elements}
                    </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Intro;
