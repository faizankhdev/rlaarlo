
"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { homeVideos, homeLearnMoreText } from "@/constant/Home-Data";

export default function DragonScaleSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="mx-auto mt-10 flex w-full max-w-[1600px] flex-col-reverse items-center gap-6 px-4 sm:px-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:pl-16">
      <div className="flex flex-col justify-center px-1 py-5 sm:px-2 sm:py-8 lg:pr-8">
        <p className="text-xs font-bold tracking-[2px] text-gray-700 sm:text-sm sm:tracking-[3px]">
          {homeVideos.dragonScale.category}
        </p>

        <h2 className="mt-2 text-2xl font-bold leading-tight text-gray-800 sm:text-3xl">
          {homeVideos.dragonScale.heading}
        </h2>

        <p className="mt-4 max-w-137.5 text-sm leading-6 text-gray-700 sm:mt-5 sm:text-base">
          {homeVideos.dragonScale.description}
        </p>

        <a
          href={homeVideos.dragonScale.learnMore}
          className="group relative mt-7 flex w-full max-w-53.75 items-center justify-between pb-3 text-base font-bold text-gray-800 transition-colors hover:text-gray-700 sm:mt-10"
        >
          {homeLearnMoreText}
          <span className="text-xl">→</span>
          <span className="absolute bottom-0 left-0 h-px w-full bg-black group-hover:hidden" />
          <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-700 ease-out group-hover:scale-x-100" />
        </a>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black sm:rounded-[30px]">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${homeVideos.dragonScale.videoId}?autoplay=1&rel=0&start=1`}
            title={homeVideos.dragonScale.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label="Play Dragon Scale Knight video"
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            <img
              src={homeVideos.dragonScale.image}
              alt={homeVideos.dragonScale.imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/25" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/90 text-[#292929] transition-all duration-300 group-hover:bg-white sm:h-15 sm:w-15">
                <Play
                  size={30}
                  strokeWidth={2.8}
                  fill="none"
                  className="ml-1"
                />
              </div>
            </div>
          </button>
        )}
      </div>
    </section>
  );
}
