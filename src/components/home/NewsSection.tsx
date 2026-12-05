
"use client";

const newsData = [
  {
    id: 1,
    image: "/images/homepageimages/newsimages/image1.webp",
    imageAlt: "RLAARLO AK962 speed run car",
    title: "Three Years Behind the RLAARLO AK962",
    description:
      "Four generations of prototypes shaped RLAARLO’s 1/6-scale electric speed run car. The development team tested what happened at launch, what changed as speed built and how much power the car...",
    link: "/blogs/news",
  },
  {
    id: 2,
    image: "/images/homepageimages/newsimages/image2.webp",
    imageAlt: "XDX rear drivetrain",
    title: "Tune the Lock: Inside the XDX Rear Drivetrain",
    description:
      "Explore the XDX rear drivetrain, including four LSD spring rates, 7075 aluminum outdrive cups, a 48P 85T engineering-nylon spur, 48P 23T steel pinion and adjustable motor mount.",
    link: "/blogs/news",
  },
  {
    id: 3,
    image: "/images/homepageimages/newsimages/image3.webp",
    imageAlt: "RLAARLO RC racing event in Indonesia",
    title:
      "RLAARLO Supports Indonesia’s RC Racing Community at KEBUT Open Series 2026 Round 3",
    description:
      "The September event brought together racers and enthusiasts for competition across three classes, with RLAARLO represented on the track and throughout the venue.",
    link: "/blogs/news",
  },
];

export default function NewsSection() {
  return (
    <section className="w-full  py-8 sm:px-5 lg:px-3">
      <div className="grid grid-cols-1 gap-7 px-10 sm:grid-cols-2 lg:grid-cols-3">
        {newsData.map((news) => (
          <article key={news.id} className="min-w-0">
            {/* News Image */}
            <div className="w-full overflow-hidden rounded-[26px]">
              <img
                src={news.image}
                alt={news.imageAlt}
                draggable={false}
                className="aspect-[2.1/1] w-full object-cover"
              />
            </div>

            {/* News Title */}
            <h2 className="mt-3 text-[20px] font-normal leading-[1.3] text-[#292929]">
              {news.title}
            </h2>

            {/* News Description */}
            <p className="mt-4 text-[14px] leading-normal text-[#666666]">
              {news.description}
            </p>

            {/* Read More - Only Hover Effect Here */}
            <a
              href={news.link}
              className="group/read mt-5 inline-flex items-center gap-3 text-[14px] text-[#292929]"
            >
              <span className="text-[16px]">—</span>

              <span className="relative inline-block">
                Read more

                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#292929] transition-transform duration-500 ease-in-out group-hover/read:scale-x-100" />
              </span>
            </a>
          </article>
        ))}
      </div>
      <div className="flex mt-10 justify-center">
        <a href="/rc-cars"><button className="w-60 text-[rgb(216,245,4)] tracking-widest text-xl bg-[#242222] h-10">View ALL</button></a>
      </div>
    </section>
  );
}
