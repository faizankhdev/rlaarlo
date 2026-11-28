
"use client";

import { ArrowRight } from "lucide-react";

const socialMediaData = [
  {
    id: 1,
    name: "Facebook",
    image: "/images/homepageimages/socialimages/image1.webp",
    link: "https://www.facebook.com/rlaarlo",
  },
  {
    id: 2,
    name: "Instagram",
    image: "/images/homepageimages/socialimages/image2.webp",
    link: "https://www.instagram.com/rlaarlo",
  },
  {
    id: 3,
    name: "YouTube",
    image: "/images/homepageimages/socialimages/image3.webp",
    link: "https://www.youtube.com",
  },
  {
    id: 4,
    name: "TikTok",
    image: "/images/homepageimages/socialimages/image4.webp",
    link: "https://www.tiktok.com",
  },
];

export default function SocialMediaSection() {
  return (
    <section className="w-full px-4.5 py-8">
      <div className="grid grid-cols-1 gap-7 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {socialMediaData.map((social) => (
          <article
            key={social.id}
            className="min-w-0 rounded-xl bg-[#f1f1f1] p-4.5"
          >
            {/* Complete Social Media Image */}
            <div className="w-full overflow-hidden">
              <img
                src={social.image}
                alt={`RLAARLO Official ${social.name}`}
                draggable={false}
                className="block aspect-square w-full object-contain"
              />
            </div>

            {/* Social Media Name */}
            <h3 className="mt-5 text-[21px] font-bold leading-tight text-black">
              {social.name}
            </h3>

            {/* Follow Us */}
            <a
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/follow mt-5 flex items-center justify-between"
            >
              {/* Follow Us Text with Hover Underline */}
              <span className="relative inline-block text-[14px] font-bold text-[#292929]">
                FOLLOW US

                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#292929] transition-transform duration-500 ease-in-out group-hover/follow:scale-x-100" />
              </span>

              {/* Arrow */}
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                className="text-[#292929] transition-transform duration-300 group-hover/follow:translate-x-1"
              />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
