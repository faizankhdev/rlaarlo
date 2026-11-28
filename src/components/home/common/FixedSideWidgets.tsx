
"use client";

import {
  FaFacebookF,
  FaPinterestP,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";

export default function FixedSideWidgets() {
  return (
    <>
      {/* Fixed Social Icons - Full Website Left Side */}
      <div className="fixed left-4 top-[42%] z-999 hidden -translate-y-1/2 flex-col gap-4 md:flex">
        <a
          href="https://www.facebook.com/rlaarlo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="text-[#17151a] transition-colors duration-300 hover:text-white"
        >
          <FaFacebookF size={19} />
        </a>

        <a
          href="https://www.pinterest.com/rlaarloRC/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pinterest"
          className="text-[#17151a] transition-colors duration-300 hover:text-white"
        >
          <FaPinterestP size={19} />
        </a>

        <a
          href="https://www.instagram.com/rlaarlo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-[#17151a] transition-colors duration-300 hover:text-white"
        >
          <FaInstagram size={19} />
        </a>

        <a
          href="https://www.tiktok.com/@rlaarloofficial"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="text-[#17151a] transition-colors duration-300 hover:text-white"
        >
          <FaTiktok size={19} />
        </a>

        <a
          href="https://www.youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="text-[#17151a] transition-colors duration-300 hover:text-white"
        >
          <FaYoutube size={19} />
        </a>
      </div>

      {/* Fixed Newsletter Tab - Full Website Left Side */}
      <a
        href="#newsletter"
        className="fixed left-3.5 top-[56%] z-999 hidden rounded-full bg-white px-2 py-1 text-[10px] font-bold tracking-[1px] text-[#29252d] transition-colors duration-300 hover:bg-[rgb(216,245,4)] md:block"
        style={{
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
        }}
      >
        NEWSLETTER
      </a>
    </>
  );
}
