"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

function Footer() {
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/en.svg",
      name: "English",
      code: "EN",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/tr.svg",
      name: "Türkçe",
      code: "TR",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/de.svg",
      name: "Deutsch",
      code: "DE",
    },
    {
      flag: "https://adapty.io/assets/uploads/flags/ua.svg",
      name: "Українська",
      code: "UA",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/pl.svg",
      name: "Polski",
      code: "PL",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/fr.svg",
      name: "Français",
      code: "FR",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/ru.svg",
      name: "Русский",
      code: "RU",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/es.svg",
      name: "Español",
      code: "ES",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/ja.svg",
      name: "日本語",
      code: "JP",
    },
    {
      flag: "https://adapty.io/assets/plugins/sitepress-multilingual-cms/res/flags/ko.svg",
      name: "한국어",
      code: "KR",
    },
    {
      flag: "https://adapty.io/assets/uploads/flags/flag-zh.svg",
      name: "中文",
      code: "CN",
    },
    {
      flag: "https://adapty.io/assets/uploads/flags/flag-pt.svg",
      name: "Português",
      code: "PT",
    },
  ];

  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

  return (
    <footer className="bg-[#191919] pt-12 pb-8 md:pt-20 md:pb-12">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Top section with CTA */}
        <div className="pb-8 md:pb-12 border-b border-[#8080805b]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white">
              Get started today or schedule a demo for your personal onboarding
            </h2>
            <div className="flex w-full flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 text-sm md:text-base font-bold uppercase text-white border-2 border-white rounded-md hover:bg-[#6720ff33] hover:border-[#6720ff] transition-all duration-300">
                Start for free
              </button>
              <button className="px-8 py-4 text-sm md:text-base font-bold uppercase text-white bg-[#6720ff] rounded-md hover:bg-[#7d3cff] hover:shadow-[0_4px_20px_rgba(103,32,255,0.4)] transition-all duration-300">
                Schedule a demo
              </button>
            </div>
          </div>
        </div>

        {/* Logo + Socials */}
        <div className="py-8 border-b border-[#8080805b] flex items-center flex-wrap justify-between gap-6">
          <img
            className="w-32 md:w-40"
            src="https://adapty.io/assets/uploads/2023/12/adapty-logo-white.svg"
            alt="Adapty logo"
          />

          <div className="flex items-center gap-6">
            {/* X (Twitter) */}
            <a
              href="#"
              className="text-white hover:text-[#6720ff] transition-colors"
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 512 512"
                fill="currentColor"
              >
                <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              className="text-white hover:text-[#6720ff] transition-colors"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 448 512"
                fill="currentColor"
              >
                <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
              </svg>
            </a>

            {/* Discord */}
            <a
              href="#"
              className="text-white hover:text-[#6720ff] transition-colors"
            >
              <svg
                className="w-7 h-7"
                viewBox="0 0 640 512"
                fill="currentColor"
              >
                <path d="M524.5 69.8a1.5 1.5 0 0 0 -.8-.7A485.1 485.1 0 0 0 404.1 32a1.8 1.8 0 0 0 -1.9 .9 337.5 337.5 0 0 0 -14.9 30.6 447.8 447.8 0 0 0 -134.4 0 309.5 309.5 0 0 0 -15.1-30.6 1.9 1.9 0 0 0 -1.9-.9A483.7 483.7 0 0 0 116.1 69.1a1.7 1.7 0 0 0 -.8 .7C39.1 183.7 18.2 294.7 28.4 404.4a2 2 0 0 0 .8 1.4A487.7 487.7 0 0 0 176 479.9a1.9 1.9 0 0 0 2.1-.7A348.2 348.2 0 0 0 208.1 430.4a1.9 1.9 0 0 0 -1-2.6 321.2 321.2 0 0 1 -45.9-21.9 1.9 1.9 0 0 1 -.2-3.1c3.1-2.3 6.2-4.7 9.1-7.1a1.8 1.8 0 0 1 1.9-.3c96.2 43.9 200.4 43.9 295.5 0a1.8 1.8 0 0 1 1.9 .2c2.9 2.4 6 4.9 9.1 7.2a1.9 1.9 0 0 1 -.2 3.1 301.4 301.4 0 0 1 -45.9 21.8 1.9 1.9 0 0 0 -1 2.6 391.1 391.1 0 0 0 30 48.8 1.9 1.9 0 0 0 2.1 .7A486 486 0 0 0 610.7 405.7a1.9 1.9 0 0 0 .8-1.4C623.7 277.6 590.9 167.5 524.5 69.8zM222.5 337.6c-29 0-52.8-26.6-52.8-59.2S193.1 219.1 222.5 219.1c29.7 0 53.3 26.8 52.8 59.2C275.3 311 251.9 337.6 222.5 337.6zm195.4 0c-29 0-52.8-26.6-52.8-59.2S388.4 219.1 417.9 219.1c29.7 0 53.3 26.8 52.8 59.2C470.7 311 447.5 337.6 417.9 337.6z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="#"
              className="text-white hover:text-[#6720ff] transition-colors"
            >
              <svg
                className="w-7 h-7"
                viewBox="0 0 640 512"
                fill="currentColor"
              >
                <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="#"
              className="text-white hover:text-[#6720ff] transition-colors"
            >
              <svg
                className="w-7 h-7"
                viewBox="0 0 640 512"
                fill="currentColor"
              >
                <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Links columns */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 py-12">
          {/* Column 1 */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">
              Paywall management
            </h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  Paywall builder
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Onboarding builder
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  AI generator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  A/B testing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Autopilot
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Targeting
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Localization
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Remote config
                </a>
              </li>
            </ul>

            <h3 className="text-white font-semibold mt-10 mb-4 text-lg">
              Infrastructure
            </h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  Subscription SDK
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Subscriber sync
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Fallback paywalls
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Refund saver
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Integrations
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Roles</h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  For developers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  For marketers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  For app owners
                </a>
              </li>
            </ul>

            <h3 className="text-white font-semibold mt-10 mb-4 text-lg">
              Stages
            </h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  Indie
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Startups
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Publishers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Enterprise
                </a>
              </li>
            </ul>

            <h3 className="text-white font-semibold mt-10 mb-4 text-lg">
              Cases
            </h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  Integrate subscriptions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Grow app revenue
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Analyze performance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Read our cases
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">
              Migrate from
            </h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  RevenueCat
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Purchasely
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Qonversion
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Superwall
                </a>
              </li>
            </ul>

            <h3 className="text-white font-semibold mt-10 mb-4 text-lg">SDK</h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  iOS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Android
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  React Native
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Flutter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  FlutterFlow
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Kotlin Multiplatform
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Capacitor
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Unity
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Stripe
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Resources</h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Ebooks
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Podcast
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Webinars
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Glossary
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Paywall library
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  LTV prediction model
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Apple fiscal calendar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Apple receipt checker
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Subscription calculator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Refund saver calculator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  In-app subscription reports
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Community
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Analytics</h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  Revenue analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  LTV analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  AI predictive analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Apple ads manager
                </a>
              </li>
            </ul>

            <h3 className="text-white font-semibold mt-10 mb-4 text-lg">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-[#b3b3b3]">
              <li>
                <a href="#" className="hover:text-white transition">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Data protection
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  System status
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  SOC2 compliance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Become a partner
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with copyright and language selector */}
        <div className="pt-8 flex flex-row items-center justify-between gap-6">
          <p className="text-[#808080] text-xs md:text-sm">
            © 2025 Adapty Tech Inc.
          </p>

          {/* Language selector */}
          <div className="relative" onMouseLeave={() => setIsOpen(false)}>
            <button
              onMouseEnter={() => setIsOpen(true)}
              className="flex items-center gap-3 px-5 py-3 bg-black hover:bg-[#2a2a2a] rounded-md transition-all text-white"
            >
              <img
                src={selectedLanguage.flag}
                alt={selectedLanguage.name}
                className="w-6 h-4 object-cover rounded"
              />
              <span className="font-medium text-sm">
                {selectedLanguage.name}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="absolute bottom-full -left-[40px] mb-2 w-full min-w-[200px] bg-black rounded-md shadow-2xl overflow-hidden">
                <div className=" overflow-y-auto">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLanguage(lang);
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-5 py-3 hover:bg-[#2a2a2a] transition-all text-left text-white text-sm"
                    >
                      <img
                        src={lang.flag}
                        alt={lang.name}
                        className="w-6 h-4 object-cover rounded"
                      />
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
