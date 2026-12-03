
"use client";

import { useState } from "react";

const learningTabs = [
  "WORLD OF RLAARLO",
  "HOW YOUR RC CAR IS MADE?",
  "RC CARS USER MANUALS",
];

export default function LearningSection() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section className="w-full px-4.5 py-8">
      <div className="flex w-full flex-col-reverse px-0 sm:px-4 md:flex-row md:px-10">
        {/* Left Content Section */}
        <div className="flex w-full flex-col justify-between bg-[#777777] px-5 py-8 sm:px-12 sm:py-12 md:w-1/2 md:py-12 lg:px-12">
          {/* Tabs / Headings */}
          <div className="flex flex-col gap-2">
            {learningTabs.map((tab, index) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(index)}
                className={`w-fit text-left text-[18px] cursor-pointer font-bold leading-[1.4] tracking-[0.5px] transition-colors duration-300 sm:text-[24px] ${
                  activeTab === index
                    ? "text-[#a0a0a0]"
                    : "text-[#a0a0a0]"
                } hover:text-white`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Discover Button */}
          <a
            href="/"
            className="mt-8 flex h-12 w-full max-w-57 items-center justify-center bg-[#29252d] text-[14px] font-bold tracking-[3px] text-[#d7ff00] transition-colors duration-300 hover:bg-black sm:mt-10"
          >
            DISCOVER
          </a>
        </div>

        {/* Right Image Section */}
        <div className="h-56 w-full overflow-hidden sm:h-80 md:h-auto md:w-1/2">
          <img
            src="/images/homepageimages/learningimage/image1.webp"
            alt="RLAARLO RC car manufacturing factory"
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}
