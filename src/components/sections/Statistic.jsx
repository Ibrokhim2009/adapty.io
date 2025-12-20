import React, { useEffect, useRef, useState } from "react";

function Statistic() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  const stats = [
    { value: 2, suffix: "B", prefix: "$", label: "tracked revenue" },
    { value: 99.99, suffix: "%", label: "historical uptime" },
    { value: 2.5, suffix: "B", label: "users served" },
    { value: 60, suffix: "B", label: "API calls / month" },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5, rootMargin: "0px 0px -100px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const frames = 60;
    const interval = duration / frames;

    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / frames;
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setCounts(stats.map((stat) => stat.value * easeProgress));

      if (frame >= frames) {
        clearInterval(timer);
        setCounts(stats.map((stat) => stat.value));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [isVisible]);

  const formatValue = (value, stat) => {
    let display = value;

    if (stat.suffix === "%") {
      display = value.toFixed(2);
    } else if (value % 1 !== 0) {
      display = value.toFixed(1);
    } else {
      display = Math.round(value);
    }

    return `${stat.prefix || ""}${display}${stat.suffix}`;
  };

  return (
    <section ref={ref} className="lg:py-[100px] md:py-[82px] py-[53px] bg-[#faf9fc]">
      <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-center flex-col lg:px-11 text-center">
        <h1 className="md:text-4xl text-[28px] sm:text-3xl leading-[100%] font-semibold text-[#111111] text-center mb-[2rem] leading-[100%] md:mb-[4.5rem]">
          Adapty processes subscription revenue with the industry’s highest SLA
          Rate
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:gap-8 sm:gap-6 gap-4 lg:gap-12 lg:gap-16">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className=" text-4xl sm:text-5xl font-bold mb-2 md:mb-4 min-w-[180px] inline-block text-center">
                {formatValue(counts[index], stat)}
              </div>
              <p className="text-lg lg:text-xl text-gray-600 capitalize">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Statistic;
