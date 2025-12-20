import React, { useState, useEffect } from "react";
import logo from "@/assets/home/logo.svg";
import {
  BookOpen,
  Mic,
  BookText,
  Users,
  Video,
  CalendarDays,
  Briefcase,
  Mail,
  FileCheck,
  CalendarCheck,
  Rocket,
  TrendingUp,
  Calculator,
  DollarSign,
  LayoutTemplate,
  Scale,
  Book,
  ListChecks,
  BarChart3,
  Globe,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Logs,
  CalendarMinus2,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { motion, AnimatePresence } from "framer-motion";
import CostomText from "../ui/CostomText";
import {
  navbarAdaptyTab,
  navbarCasesTab,
  navbarIntegrationTab,
  navbarProductTab,
  navbarResourcesTab,
  navbarSolutionTab,
} from "@/constants/navbar";
import CustomText from "../ui/CostomText";

function Navbar() {
  const languages = [
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/en.svg",
      name: "English",
      nativeName: "EN",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/tr.svg",
      name: "Türkçe",
      nativeName: "TR",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/de.svg",
      name: "Deutsch",
      nativeName: "DE",
    },
    {
      flag: "https://adapty.io/assets/uploads/flags/ua.svg",
      name: "Українська",
      nativeName: "UA",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/pl.svg",
      name: "Polski",
      nativeName: "PL",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/fr.svg",
      name: "Français",
      nativeName: "FR",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/ru.svg",
      name: "Русский",
      nativeName: "RU",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/es.svg",
      name: "Español",
      nativeName: "ES",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/ja.svg",
      name: "日本語",
      nativeName: "JP",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/ko.svg",
      name: "한국어",
      nativeName: "KR",
    },
    {
      flag: "https://adapty.io/assets/uploads/flags/flag-zh.svg",
      name: "中文",
      nativeName: "CN",
    },
    {
      flag: "https://adapty.io/assets/uploads/flags/flag-pt.svg",
      name: "Português",
      nativeName: "PT",
    },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [selectedLang, setSelectedLang] = useState(languages[0]);
  const [productTab, setProductTab] = useState("Product");
  const [mobileProductTab, setMobileProductTab] = useState("Product");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navHeight = isScrolled ? 72 : 100;

  const menuItems = [
    {
      label: "Product",
      isTabbed: true,
    },
    {
      label: "Cases",
      megaContent: (
        <div className="pb-6">
          <h3 className="border-t pl-3 hover:text-custom-purple-hover cursor-pointer uppercase mb-5 pt-6 text-[1rem] text-gray-500 font-semibold border-solid border-b-[#8080803c] w-full">
            USER STORIES
          </h3>
          <div className="grid grid-cols-3">
            {navbarCasesTab?.map((item, index) => (
              <div
                className="p-4 flex cursor-pointer hover:bg-custom-purple-opacity transition-all duration-300 items-start gap-4 rounded-[1.1rem]"
                key={index + 1}
              >
                <img className="w-12 rounded-lg h-12" src={item?.img} alt="" />
                <div className="flex flex-col justify-evenly h-full">
                  <h2 className="font-bold leading-5 text-[calc(1-2px)]">
                    {item?.title}
                  </h2>
                  <span className="text-[0.75rem]">{item?.description}</span>
                </div>
              </div>
            ))}
            <NavLink
              className={
                "font-bold text-lg text-center flex items-center justify-start pl-4"
              }
            >
              View all studies
            </NavLink>
          </div>
        </div>
      ),
    },
    {
      label: "Resources",
      megaContent: (
        <div className="py-8 flex justify-between h-full max-w-[1100px] w-full mx-auto">
          <div className="flex flex-col justify-between gap-6">
            {navbarResourcesTab.slice(0, 2).map((group, index) => (
              <div key={index}>
                <h3 className="uppercase pl-3 tracking-widest mb-5 text-[0.9rem] text-gray-500 font-semibold">
                  {group.groupTitle}
                </h3>
                <div className="flex flex-col gap-2">
                  {group?.items?.map((item, idx) => (
                    <CustomText
                      key={idx}
                      Icon={item?.icon}
                      text={item?.text}
                      hoverBg={true}
                      className="flex items-center gap-3"
                      textClassName="text-md"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col h-full gap-6 items-start">
            {navbarResourcesTab.slice(2, 3).map((group, index) => (
              <div key={index}>
                <h3 className="uppercase pl-3 tracking-widest mb-5 text-[0.9rem] text-gray-500 font-semibold">
                  {group.groupTitle}
                </h3>
                <div className="flex flex-col gap-2">
                  {group?.items?.map((item, idx) => (
                    <CustomText
                      key={idx}
                      Icon={item?.icon}
                      text={item?.text}
                      hoverBg={true}
                      className="flex items-center gap-3"
                      textClassName="text-md"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6 justify-between">
            {navbarResourcesTab.slice(3, 5).map((group, index) => (
              <div key={index}>
                <h3 className="uppercase pl-3 tracking-widest mb-5 text-[0.9rem] text-gray-500 font-semibold">
                  {group.groupTitle}
                </h3>
                <div className="flex flex-col gap-2">
                  {group?.items?.map((item, idx) => (
                    <CustomText
                      key={idx}
                      Icon={item?.icon}
                      text={item?.text}
                      hoverBg={true}
                      className="flex items-center gap-3"
                      textClassName="text-md"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      label: "Docs",
      megaContent: (
        <div className=" flex items-start justify-start">
          <div className="flex py-[1.9rem] max-w-[230px] items-start w-full flex-col gap-2 border-r border-[#8080803c] pr-3 mr-6">
            {[
              "Quick start",
              "Migrate to Adapty",
              "Platform status page",
              "Support Center",
              "All docs",
            ]?.map((item, index) => (
              <CustomText
                key={index}
                hoverBg={true}
                text={item}
                className="flex gap-3 justify-start items-start "
                textClassName="text-[1rem] font-bold"
              />
            ))}
          </div>
          <div className="w-full">
            <div>
              <h3 className="pl-3 uppercase tracking-widest mb-5 pt-6 text-[1rem] text-gray-500 font-semibold w-full">
                {navbarAdaptyTab.first_row.title}
              </h3>
              <div className="flex flex-wrap">
                {navbarAdaptyTab.first_row.elements.map((item, index) => (
                  <CustomText
                    className="flex items-center gap-5 text-[#111111c4]"
                    text={item?.text}
                    imageSrc={item?.img}
                    key={index + 1}
                    hoverBg={true}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-start gap-10">
              {navbarAdaptyTab.second_row?.map((item, index) => (
                <div key={index}>
                  <h3 className="pl-3 uppercase tracking-widest mb-5 pt-6 text-[1rem] text-gray-500 font-semibold w-full">
                    {item?.title}
                  </h3>
                  <div>
                    {item?.elements?.map((el, index2) => (
                      <CustomText
                        text={el?.text}
                        imageSrc={el?.img}
                        key={index2 + 1}
                        hoverBg={true}
                        className="flex items-center gap-5 text-[#111111c4]"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    { label: "Blog", href: "/blog" },
    { label: "Pricing", href: "/pricing" },
  ];

  return (
    <div
      className={`fixed top-0 left-0 w-full z-[9000] transition-colors duration-300 ${
        isScrolled
          ? "bg-white shadow-md border-b-1 border-b-[#8080803c]"
          : "bg-[#f8f4f2] hover:bg-white"
      }`}
    >
      <motion.nav
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className={`max-w-[1100px] ${
          isScrolled
            ? "h-[58px] lg:h-[68px] xl:h-[100px]"
            : "h-24 xl:h-[100px] lg:h-[68px]"
        } mx-auto flex items-center justify-between px-4`}
      >
        {/* Logo + Language */}
        <div className="flex items-center gap-4">
          <NavLink to="/">
            <motion.img
              className="w-[100px]"
              src={logo}
              alt="Adapty"
              whileHover={{ scale: 1.05 }}
            />
          </NavLink>

          <Popover open={langOpen} onOpenChange={setLangOpen}>
            <PopoverTrigger asChild>
              <motion.div
                className="flex items-center gap-1 bg-black text-white px-2 py-1 rounded cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-xs font-bold">
                  {selectedLang.nativeName}
                </span>
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </PopoverTrigger>
            <PopoverContent className="w-48">
              {languages.map((lang) => (
                <div
                  key={lang.nativeName}
                  className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer"
                  onClick={() => {
                    setSelectedLang(lang);
                    setLangOpen(false);
                  }}
                >
                  <img src={lang.flag} alt={lang.name} className="w-6 h-4" />
                  <span className="text-sm">{lang.name}</span>
                </div>
              ))}
            </PopoverContent>
          </Popover>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-3 relative">
          {menuItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setHoveredItem(item.label)}
              onMouseLeave={() => {
                setHoveredItem(null);
                if (item.isTabbed) setProductTab("Product");
              }}
            >
              {item.href ? (
                item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 text-sm hover:text-purple-600 font-medium"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    to={item.href}
                    className="text-gray-700 text-sm hover:text-purple-600 font-medium"
                  >
                    {item.label}
                  </NavLink>
                )
              ) : (
                <div className="flex items-center text-sm cursor-pointer text-gray-700 hover:text-purple-600 font-medium">
                  {item.label}
                  {item.megaContent || item.isTabbed ? (
                    <ChevronDown className="ml-1 w-4 h-4" />
                  ) : null}
                </div>
              )}
            </div>
          ))}
          <h1
            className="text-sm font-bold cursor-pointer bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(92deg, #FF9500 10%, #FE5C60 80%)",
            }}
          >
            web2app
          </h1>

          {/* Единое мега-меню */}
          <AnimatePresence>
            {hoveredItem && (
              <motion.div
                className="fixed left-0 w-full bg-white border-t border-[#8080803c] shadow-lg z-40"
                style={{ top: navHeight }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                onMouseEnter={() => setHoveredItem(hoveredItem)}
                onMouseLeave={() => {
                  setHoveredItem(null);
                  setProductTab("Product");
                }}
              >
                <div className="max-w-[1100px] h-full mx-auto">
                  {hoveredItem === "Product" ? (
                    <div className="flex h-full justify-start gap-2">
                      {/* Табы для Product */}
                      <div className="flex pt-8 max-w-[180px] w-full flex-col items-start border-r border-[#8080803c] gap-3">
                        {[
                          "Product",
                          "Solution",
                          "Adapty SDK",
                          "Integrations",
                        ].map((tab) => (
                          <button
                            key={tab}
                            onMouseEnter={() => setProductTab(tab)}
                            className={`w-[150px] h-[40px] rounded-sm flex items-center justify-between px-3 text-[1rem] font-semibold transition-colors ${
                              productTab === tab
                                ? "text-purple-600 bg-custom-purple-opacity"
                                : "text-black"
                            }`}
                          >
                            {tab}
                            <ChevronRight />
                          </button>
                        ))}
                      </div>
                      {/* Контент таба */}
                      <div className="w-full">
                        <AnimatePresence mode="wait" className="w-full">
                          <motion.div
                            key={productTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid w-full pb-7 min-h-[300px] gap-12"
                          >
                            {productTab === "Product" && (
                              <div className="py-4 w-full  flex justify-between">
                                {navbarProductTab?.map((item, index) => (
                                  <div className="w-full" key={index}>
                                    <CostomText
                                      hoverBg={true}
                                      text={item.question}
                                      className="font-extrabold mb-6"
                                    />
                                    <h3 className="border-t pl-3 uppercase mb-5 pt-6 text-[1rem] text-gray-500 font-semibold border-solid border-b-[#8080803c] w-full">
                                      {item?.tab}
                                    </h3>
                                    <div className="flex flex-col gap-2">
                                      {item?.elements.map((el, index2) => (
                                        <CostomText
                                          key={index2}
                                          text={el}
                                          className="font-semibold gap-5 text-[#111111c4] text-sm"
                                        />
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                            {productTab === "Solution" && (
                              <div className=" w-full  flex justify-between">
                                {navbarSolutionTab?.map((item, index) => (
                                  <div className="w-full" key={index}>
                                    <h3 className="pl-3 uppercase mb-5 pt-6 text-[1rem] text-gray-500 font-semibold w-full">
                                      {item?.name}
                                    </h3>
                                    <div className="flex flex-col gap-2">
                                      {item?.elements.map((el, elIndex) => (
                                        <CostomText
                                          key={elIndex}
                                          text={el}
                                          Icon={Rocket}
                                          className="font-semibold text-sm justify-start gap-2 text-[#111111c4]"
                                        />
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {productTab === "Adapty SDK" && (
                              <div className="">
                                <div>
                                  <h3 className="pl-3 uppercase tracking-widest mb-5 pt-6 text-[1rem] text-gray-500 font-semibold w-full">
                                    {navbarAdaptyTab.first_row.title}
                                  </h3>
                                  <div className="flex flex-wrap">
                                    {navbarAdaptyTab.first_row.elements.map(
                                      (item, index) => (
                                        <CustomText
                                          className="flex items-center gap-5 text-[#111111c4]"
                                          text={item?.text}
                                          imageSrc={item?.img}
                                          key={index + 1}
                                          hoverBg={true}
                                        />
                                      )
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center justify-start gap-10">
                                  {navbarAdaptyTab.second_row?.map(
                                    (item, index) => (
                                      <div key={index}>
                                        <h3 className="pl-3 uppercase tracking-widest mb-5 pt-6 text-[1rem] text-gray-500 font-semibold w-full">
                                          {item?.title}
                                        </h3>
                                        <div>
                                          {item?.elements?.map((el, index2) => (
                                            <CustomText
                                              text={el?.text}
                                              imageSrc={el?.img}
                                              key={index2 + 1}
                                              hoverBg={true}
                                              className="flex items-center gap-5 text-[#111111c4]"
                                            />
                                          ))}
                                        </div>
                                      </div>
                                    )
                                  )}
                                </div>
                              </div>
                            )}

                            {productTab === "Integrations" && (
                              <div className="">
                                <h3 className="uppercase pl-4 tracking-widest mb-5 pt-6 text-[1rem] text-gray-500 font-semibold w-full">
                                  INTEGRATIONS
                                </h3>
                                <div className="grid grid-cols-4 gap-1 w-full">
                                  {navbarIntegrationTab.map((item, index) => (
                                    <div
                                      key={index}
                                      className="
        group
        flex items-center
        px-3
        gap-1
        h-[40px]
        rounded-sm
        cursor-pointer
        transition-all duration-300 ease-out
        hover:bg-[#6720ff0a]
      "
                                    >
                                      <div className="flex items-center gap-4">
                                        {item.img ? (
                                          <img
                                            src={item.img}
                                            alt={item.title}
                                            className="
              w-6 h-6 object-contain
              filter grayscale opacity-60
              group-hover:filter-none group-hover:opacity-100
              transition-all duration-300
            "
                                          />
                                        ) : null}

                                        <span
                                          className="
            font-semibold
            text-black
            text-base w-full
            transition-all duration-300 ease-out
            group-hover:text-[#8D45F6]
          "
                                        >
                                          {item.title}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  ) : (
                    menuItems.find((i) => i.label === hoveredItem)?.megaContent
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <NavLink
            to="/login"
            className="text-gray-700 hover:text-purple-600 font-medium"
          >
            Log in
          </NavLink>
          <Button
            variant="outline"
            className={
              "text-custom-purple rounded-lg border-2 hover:bg-white cursor-pointer border-custom-purple-hover hover:border-custom-purple hover:text-custom-purple group"
            }
          >
            Sign up{" "}
            <ChevronRight
              className="w-4 group-hover:translate-x-0 -translate-x-1
          transition-all h-4 ml-1"
            />
          </Button>
          <Button
            className="
    px-4 py-2
     rounded-lg
    group
    bg-custom-purple
    hover:bg-custom-purple-hover
    shadow-[0_4px_12px_rgba(103,32,255,0.25)]
    hover:shadow-[0_6px_18px_rgba(103,32,255,0.35)]
    transition-shadow
  "
          >
            Contact sales{" "}
            <ChevronRight
              className="w-4 group-hover:translate-x-0 -translate-x-1
          transition-all h-4 ml-1"
            />
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden flex items-center gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <div className="items-center gap-3 flex">
              <Button
                variant="outline"
                className={
                  "text-custom-purple py-1 px-3 hidden md:flex lg:hidden rounded-lg border-2 hover:bg-white cursor-pointer border-custom-purple-hover hover:border-custom-purple hover:text-custom-purple group"
                }
              >
                Sign up
                <ChevronRight
                  className="group-hover:translate-x-0 justify-start 
          transition-all h-4"
                />
              </Button>
              <Button
                className=" md:flex hidden lg:hidden
    px-3 py-1
     rounded-lg
    group
    bg-custom-purple
    hover:bg-custom-purple-hover
    shadow-[0_4px_12px_rgba(103,32,255,0.25)]
    hover:shadow-[0_6px_18px_rgba(103,32,255,0.35)]
    transition-shadow
  "
              >
                Contact sales{" "}
                <ChevronRight
                  className="w-4 group-hover:translate-x-0 -translate-x-1
          transition-all h-4"
                />
              </Button>
            </div>
            <button className="mr-3 md:hidden inline">
              <LogOut />
            </button>
            <button className="mr-3 md:hidden inline">
              <CalendarMinus2 />
            </button>

            <SheetTrigger asChild>
              <button variant="ghost" size="icon">
                <AnimatePresence initial={false} mode="wait">
                  {mobileOpen ? (
                    <motion.div
                      key="x"
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0, rotate: 90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Logs className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className={`w-full ${
                isScrolled ? "mt-10" : "mt-20"
              }  sm:w-[400px] p-0`}
            >
              <div className={`flex flex-col h-[calc(100%-80px)]`}>
                {/* Mobile Menu Content */}
                <div className="flex-1 overflow-y-auto p-4">
                  <Accordion type="single" collapsible className="w-full">
                    {/* Product Section */}
                    <AccordionItem value="product-main" className="border-b">
                      <AccordionTrigger className="text-sm font-semibold hover:no-underline py-4">
                        Product
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pl-2">
                          {navbarProductTab?.map((item, index) => (
                            <div key={index}>
                              <div className="font-bold text-sm mb-2">
                                {item.question}
                              </div>
                              <h4 className="uppercase text-xs text-gray-500 font-semibold mb-2">
                                {item?.tab}
                              </h4>
                              <div className="space-y-2">
                                {item?.elements.map((el, index2) => (
                                  <NavLink
                                    key={index2}
                                    to="#"
                                    className="block text-sm text-gray-700 hover:text-purple-600 py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {el}
                                  </NavLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Solution Section */}
                    <AccordionItem value="solution" className="border-b">
                      <AccordionTrigger className="text-sm font-semibold hover:no-underline py-4">
                        Solution
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pl-2">
                          {navbarSolutionTab?.map((item, index) => (
                            <div key={index}>
                              <h4 className="uppercase text-xs text-gray-500 font-semibold mb-2">
                                {item?.name}
                              </h4>
                              <div className="space-y-2">
                                {item?.elements.map((el, elIndex) => (
                                  <NavLink
                                    key={elIndex}
                                    to="#"
                                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-purple-600 py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    <Rocket className="w-4 h-4" />
                                    {el}
                                  </NavLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Adapty SDK Section */}
                    <AccordionItem value="adapty-sdk" className="border-b">
                      <AccordionTrigger className="text-sm font-semibold hover:no-underline py-4">
                        Adapty SDK
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pl-2">
                          <div>
                            <h4 className="uppercase text-xs text-gray-500 font-semibold mb-2">
                              {navbarAdaptyTab.first_row.title}
                            </h4>
                            <div className="space-y-2">
                              {navbarAdaptyTab.first_row.elements.map(
                                (item, index) => (
                                  <NavLink
                                    key={index}
                                    to="#"
                                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-purple-600 py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {item?.img && (
                                      <img
                                        src={item.img}
                                        alt=""
                                        className="w-4 h-4"
                                      />
                                    )}
                                    {item?.text}
                                  </NavLink>
                                )
                              )}
                            </div>
                          </div>
                          {navbarAdaptyTab.second_row?.map((item, index) => (
                            <div key={index}>
                              <h4 className="uppercase text-xs text-gray-500 font-semibold mb-2">
                                {item?.title}
                              </h4>
                              <div className="space-y-2">
                                {item?.elements?.map((el, index2) => (
                                  <NavLink
                                    key={index2}
                                    to="#"
                                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-purple-600 py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {el?.img && (
                                      <img
                                        src={el.img}
                                        alt=""
                                        className="w-4 h-4"
                                      />
                                    )}
                                    {el?.text}
                                  </NavLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Integrations Section */}
                    <AccordionItem value="integrations" className="border-b">
                      <AccordionTrigger className="text-sm font-semibold hover:no-underline py-4">
                        Integrations
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pl-2">
                          <h4 className="uppercase text-xs text-gray-500 font-semibold mb-3">
                            INTEGRATIONS
                          </h4>
                          {navbarIntegrationTab.map((item, index) => (
                            <NavLink
                              key={index}
                              to="#"
                              className="flex items-center gap-3 text-sm text-gray-700 hover:text-purple-600 py-2"
                              onClick={() => setMobileOpen(false)}
                            >
                              {item.img && (
                                <img
                                  src={item.img}
                                  alt={item.title}
                                  className="w-5 h-5 object-contain"
                                />
                              )}
                              {item.title}
                            </NavLink>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Cases Menu */}
                    <AccordionItem value="cases" className="border-b">
                      <AccordionTrigger className="text-sm font-semibold hover:no-underline py-4">
                        Cases
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3 pl-2">
                          <h4 className="uppercase text-xs text-gray-500 font-semibold mb-3">
                            USER STORIES
                          </h4>
                          {navbarCasesTab?.map((item, index) => (
                            <NavLink
                              key={index}
                              to="#"
                              className="flex items-start gap-3 py-2"
                              onClick={() => setMobileOpen(false)}
                            >
                              <img
                                className="w-10 h-10 rounded-lg flex-shrink-0"
                                src={item?.img}
                                alt=""
                              />
                              <div>
                                <h3 className="font-bold text-sm leading-tight">
                                  {item?.title}
                                </h3>
                                <p className="text-xs text-gray-600 mt-1">
                                  {item?.description}
                                </p>
                              </div>
                            </NavLink>
                          ))}
                          <NavLink
                            to="#"
                            className="block font-bold text-sm text-purple-600 pt-2"
                            onClick={() => setMobileOpen(false)}
                          >
                            View all studies
                          </NavLink>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Resources Menu */}
                    <AccordionItem value="resources" className="border-b">
                      <AccordionTrigger className="text-sm font-semibold hover:no-underline py-4">
                        Resources
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pl-2">
                          {navbarResourcesTab.map((group, index) => (
                            <div key={index}>
                              <h4 className="uppercase text-xs text-gray-500 font-semibold mb-2">
                                {group.groupTitle}
                              </h4>
                              <div className="space-y-2">
                                {group?.items?.map((item, idx) => (
                                  <NavLink
                                    key={idx}
                                    to="#"
                                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-purple-600 py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {item?.icon && (
                                      <item.icon className="w-4 h-4" />
                                    )}
                                    {item?.text}
                                  </NavLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Docs Menu */}
                    <AccordionItem value="docs" className="border-b">
                      <AccordionTrigger className="text-sm font-semibold hover:no-underline py-4">
                        Docs
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pl-2">
                          <div className="space-y-2 pb-4 border-b">
                            {[
                              "Quick start",
                              "Migrate to Adapty",
                              "Platform status page",
                              "Support Center",
                              "All docs",
                            ]?.map((item, index) => (
                              <NavLink
                                key={index}
                                to="#"
                                className="block text-sm font-bold text-gray-700 hover:text-purple-600 py-1"
                                onClick={() => setMobileOpen(false)}
                              >
                                {item}
                              </NavLink>
                            ))}
                          </div>
                          <div>
                            <h4 className="uppercase text-xs text-gray-500 font-semibold mb-2">
                              {navbarAdaptyTab.first_row.title}
                            </h4>
                            <div className="space-y-2">
                              {navbarAdaptyTab.first_row.elements.map(
                                (item, index) => (
                                  <NavLink
                                    key={index}
                                    to="#"
                                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-purple-600 py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {item?.img && (
                                      <img
                                        src={item.img}
                                        alt=""
                                        className="w-4 h-4"
                                      />
                                    )}
                                    {item?.text}
                                  </NavLink>
                                )
                              )}
                            </div>
                          </div>
                          {navbarAdaptyTab.second_row?.map((item, index) => (
                            <div key={index}>
                              <h4 className="uppercase text-xs text-gray-500 font-semibold mb-2">
                                {item?.title}
                              </h4>
                              <div className="space-y-2">
                                {item?.elements?.map((el, index2) => (
                                  <NavLink
                                    key={index2}
                                    to="#"
                                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-purple-600 py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {el?.img && (
                                      <img
                                        src={el.img}
                                        alt=""
                                        className="w-4 h-4"
                                      />
                                    )}
                                    {el?.text}
                                  </NavLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  {/* Simple Links */}
                  <div className="space-y-1 border-t">
                    <NavLink
                      to="/pricing"
                      className="block text-sm font-semibold text-gray-700 hover:text-purple-600 py-4 border-b"
                      onClick={() => setMobileOpen(false)}
                    >
                      Pricing
                    </NavLink>
                    <NavLink
                      to="/blog"
                      className="block text-sm mb-3 font-semibold text-gray-700 hover:text-purple-600 py-4 border-b"
                      onClick={() => setMobileOpen(false)}
                    >
                      Blog
                    </NavLink>
                    <NavLink
                      className="text-sm font-bold cursor-pointer bg-clip-text text-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(92deg, #FF9500 10%, #FE5C60 80%)",
                      }}
                    >
                      web2app
                    </NavLink>
                  </div>
                </div>

                {/* Mobile Footer - Buttons & Language */}
                <div className="p-4 border-t bg-white space-y-3">
                  <div className="flex items-center w-full  gap-2">
                    <Button
                      variant="outline"
                      className=" border-2 w-[30%] border-purple-600 text-purple-600 hover:bg-purple-50"
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign up
                    </Button>
                    <Button
                      className="w-[70%] bg-custom-purple hover:bg-custom-purple-hover"
                      onClick={() => setMobileOpen(false)}
                    >
                      Contact sales
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </motion.nav>
    </div>
  );
}

export default Navbar;
