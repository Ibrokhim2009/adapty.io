import React from "react";
import CustomText from "../ui/CostomText";

function Enterprice() {
  return (
    <div className="max-w-[1050px] mx-auto w-full py-[74px] lg:py-[100px]">
      <h1 className="text-4xl text-center mb-10 font-medium">
        Enterprise-grade platform
      </h1>
      <div className="flex justify-between gap-6 px-[26px] lg:flex-row flex-col">
        <div className="border-l-2 lg:border-0 w-full lg:pl-0 pl-[43px] border-custom-purple-hover w-full">
          <h4 className=" text-2xl lg:text-xl font-bold mb-1 lg:mb-4">Secure</h4>
          <ul className="text-[18px] space-y-[7px]">
            <li>SOC2 verified</li>
            <li>Encrypted</li>
            <li>24/7 global fraud monitoring</li>
          </ul>
        </div>
        <div className="border-l-2 w-full pl-[43px] border-custom-purple-hover">
          <h4 className=" text-2xl lg:text-xl font-bold mb-1 lg:mb-4">Reliable</h4>
          <ul className="text-[18px] max-w-[255px] space-y-[7px]">
            <CustomText
              text="99.99% SLA"
              className="justify-start -ml-3 hover:text-custom-purple-hover gap-2 underline"
            />
            <li>Over $500M/year of in-app purchases processed</li>
          </ul>
        </div>
        <div className=" w-full pl-[43px] border-l-2 border-custom-purple-hover">
          <h4 className=" text-2xl lg:text-xl font-bold mb-1 lg:mb-4">Responsive</h4>
          <ul className="text-[18px] space-y-[7px]">
            <li>Dedicated customer success manager</li>
            <li>Direct communication via Slack</li>
            <li>Live chat on the website</li>
            <li>Four ways to reach us</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Enterprice;
