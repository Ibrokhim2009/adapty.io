import { ChevronRight } from "lucide-react";
import React from "react";

function CustomText({
  text = "",
  color = "text-black",
  bgColor = "",
  hoverBg = false,
  border = false,
  Icon = null,
  imageSrc = null,
  imageAlt = "",
  textClassName = "text-lg",
  className = "",
  isIconVisible = false,
}) {
  return (
    <div
      className={`
        group
        flex items-center justify-between
        py-2 px-3
        rounded-sm
        cursor-pointer
        transition-all duration-300 ease-out
        ${color}
        group-hover:text-[#8D45F6]
        ${bgColor || ""}
        ${hoverBg ? "group-hover:bg-[#6720ff0a]" : ""}
        ${border ? "border border-black" : ""}
        ${className}

      `}
    >
      <div className="flex items-center gap-3">
        {/* Картинка */}
        {imageSrc && (
          <img
            src={imageSrc}
            alt={imageAlt || text}
            className="w-6 h-6 object-contain" // исправлено!
          />
        )}

        {/* Иконка (только если нет картинки) */}
        {!imageSrc && Icon && (
          <Icon className="w-5 h-5 text-gray-500 group-hover:text-[#8D45F6] transition-colors duration-300" />
        )}

        {/* Текст */}
        <span
          className={`${textClassName} font-semibold transition-transform duration-300 ease-out`}
        >
          {text}
        </span>
      </div>

      {/* Стрелка */}
      <ChevronRight
        className={`
    w-5 h-5
    text-inherit
    transition-all duration-300 ease-out
    ${
      isIconVisible
        ? "opacity-100 translate-x-0 group-hover:translate-x-1"
        : "opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0"
    }
  `}
      />
    </div>
  );
}

export default CustomText;
