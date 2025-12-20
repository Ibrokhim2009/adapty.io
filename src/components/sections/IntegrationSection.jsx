import { ArrowRight, Check, ChevronRight, Copy, Quote } from "lucide-react";
import React, { useState } from "react";

const IntegrateSection = () => {
  const [activeTab, setActiveTab] = useState("Swift");
  const [copied, setCopied] = useState(false);

  const tabs = ["Swift", "Kotlin", "React Native", "Flutter", "Unity"];

  const codeSnippets = {
    Swift: `// Your app's code
using AdaptySDK;

Adapty.makePurchase(product, (profile, error) => {
  if (error == null) {
    // successful purchase
  }
});`,
    Kotlin: `// Your app's code
Adapty.activate(this, AdaptyConfig.Builder("YOUR_APP_KEY").build())

// Make a purchase, Adapty handles the rest
Adapty.makePurchase(activity, product) { result ->
  when (result) {
    is AdaptyResult.Success -> {
      if (result.value is AdaptyPurchaseResult.Success)
        // successful purchase
    }
    is AdaptyResult.Error -> {
      // handle the error
    }
  }
}`,
    "React Native": `// Your app's code
import { adapty } from 'react-native-adapty';
await adapty.activate('YOUR_APP_KEY');

// Make a purchase, Adapty handles the rest
try {
  const profile = await adapty.makePurchase(product);
  // successful purchase
} catch (error) {
  // handle the error
}`,
    Flutter: `// Your app's code
import 'package:adapty_flutter/adapty_flutter.dart';

try {
  await Adapty().activate();

  // Make a purchase, Adapty handles the rest
  final purchaseResult = await Adapty().makePurchase(product: product);
  // successful purchase
} on AdaptyError catch (adaptyError) {
  // handle the error
} catch (error) {
  // handle other errors
}`,
    Unity: `// Your app's code
using AdaptySDK;

Adapty.makePurchase(product, (profile, error) => {
  if (error == null) {
    // successful purchase
  }
});`,
  };

  const highlightSwiftCode = (code) => {
    const lines = code.split("\n");
    return lines.map((line, index) => {
      let highlightedLine = line;

      // Comments in gray italic
      if (line.trim().startsWith("//")) {
        return (
          <div key={index} className="flex">
            <span className="text-[#5a5a5a] w-12 text-right pr-4 select-none">
              {index + 1}
            </span>
            <span className="text-[#6a9955] italic">{line}</span>
          </div>
        );
      }

      // Keywords in purple
      const keywords = ["using", "if", "null"];
      keywords.forEach((keyword) => {
        const regex = new RegExp(`\\b${keyword}\\b`, "g");
        highlightedLine = highlightedLine.replace(
          regex,
          `<span class="text-[#c586c0]">${keyword}</span>`
        );
      });

      // Function names in yellow/green
      highlightedLine = highlightedLine.replace(
        /\b(Adapty|makePurchase)\b/g,
        '<span class="text-[#dcdcaa]">$1</span>'
      );

      // Variables in light blue
      highlightedLine = highlightedLine.replace(
        /\b(product|profile|error)\b/g,
        '<span class="text-[#9cdcfe]">$1</span>'
      );

      // Operators
      highlightedLine = highlightedLine.replace(
        /==/g,
        '<span class="text-[#d4d4d4]">==</span>'
      );

      return (
        <div key={index} className="flex">
          <span className="text-[#5a5a5a] w-12 text-right pr-4 select-none">
            {index + 1}
          </span>
          <span dangerouslySetInnerHTML={{ __html: highlightedLine }} />
        </div>
      );
    });
  };
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippets[activeTab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  return (
    <section className="w-full  bg-[#1a1a1a] text-white pt-24 ">
      <div className="max-w-[1100px] px-5 border-b border-[#80808084] pb-24 mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-semibold mb-0 leading-tight">
            Integrate in-app purchases with a few lines of code
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Left Column - Description & Testimonial */}
          <div className="space-y-12">
            {/* Description */}
            <div className="text-white leading-relaxed">
              <p className="mb-4 text-center sm:text-start">
                Integrate IAPs within a few hours without server coding. Adapty
                handles the correct subscription state, taking everything under
                the hood, from free trials to refunds, in a simple,
                developer-friendly SDK.
              </p>
              <a
                href="#"
                className="inline-flex text-center items-center text-white font-medium gap-2 hover:gap-3 transition-all"
              >
                Make subscriptions easy
                <ArrowRight />
              </a>
            </div>

            {/* Testimonial Card */}
            <div className=" relative rounded-xl p-5 border border-[#2a2a2a]">
              <div className="absolute transform rotate-180 -top-5 left-8 bg-[#1a1a1a] p-2 rounded-full">
                <Quote />
              </div>

              <div className="flex items-start gap-4 mb-6">
                <img
                  src="https://adapty.io/assets/uploads/2024/02/Smitten_Color-Logo-Small-02.webp"
                  className="h-10"
                  alt=""
                />
              </div>

              <blockquote className="text-white text-base md:text-sm lg:text-base leading-relaxed mb-8">
                "Adapty SDK made integrating in-app purchases a walk in the
                park. With just a few lines of code, I was able to implement
                subscriptions seamlessly for both iOS and Android."
              </blockquote>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src="https://adapty.io/assets/uploads/2024/02/Magnus-Olafsson-Smitten@2x.webp"
                    alt="Magnús Ólafsson"
                  />
                </div>
                <div>
                  <div className="font-semibold text-white">
                    Magnús Ólafsson
                  </div>
                  <div className="text-sm text-[#888]">
                    Chief Technology Officer at Smitten
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Code Editor */}
          <div className="relative bg-[#1e1e1e] rounded-md overflow-hidden border border-[#2a2a2a]">
            {/* Tabs */}
            <div className="flex border-b justify-between border-[#2a2a2a]">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full p-[10px] font-medium text-[12px] md:text-sm whitespace-nowrap transition-colors relative ${
                    activeTab === tab
                      ? "text-white bg-[#1e1e1e]"
                      : "text-[#888] hover:text-[#ccc]"
                  }`}
                  style={{
                    borderBottom:
                      activeTab === tab ? "2px solid white" : "none",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Code Display */}
            <div className="py-4 overflow-x-auto md:overflow-x-visible">
              <pre
                className="text-sm leading-relaxed font-mono text-[#d4d4d4] 
      whitespace-pre          /* сохраняем пробелы и табы */
      md:whitespace-pre      /* на десктопе — как обычно */
      overflow-x-auto        /* горизонтальная прокрутка только если нужно */
      md:overflow-x-visible
    "
              >
                <code
                  className="
        block
        whitespace-break-spaces   /* главное: переносим длинные слова/строки */
        break-words               /* ломает длинные слова если нужно */
        md:break-normal           /* на десктопе — не ломать */
      "
                >
                  {highlightSwiftCode(codeSnippets[activeTab])}
                </code>
              </pre>

              {/* Кнопка копирования */}
              <button
                onClick={handleCopy}
                className="absolute top-14 right-3 flex items-center gap-2 text-xs text-[#aaa] bg-[#2a2a2a] border border-[#3a3a3a] rounded-md px-2 py-1 hover:text-white hover:bg-[#333] transition-all z-10"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">
                  {copied ? "Copied!" : "Copy"}
                </span>
              </button>

              {/* GitHub Badge */}
              <div className="mt-8 pt-4 px-3 md:px-8 border-t border-[#2a2a2a] flex flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-[#888]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span className="text-[#888] text-[10px] sm:text-sm">100% Open Source</span>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm text-[#888] hover:text-white transition-colors border border-[#3a3a3a] rounded-lg px-2 sm:px-4 py-1 md:py-2"
                >
                  Go to GitHub
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6h8m0 0L6 2m4 4l-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrateSection;
