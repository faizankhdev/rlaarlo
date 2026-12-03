
const imagePath = "/images/about-page-images";

export const aboutImages = {
  hero: `${imagePath}/image1.webp`,
  birth: `${imagePath}/image2.webp`,
  technology: `${imagePath}/image3.webp`,
  roadmap: `${imagePath}/image4.webp`,
};

export const roadmap = [
  {
    title: "2021–2024: Foundation & Fission",
    image: aboutImages.roadmap,
    imageSide: "right",
    content: [
      {
        heading: "Brand Building",
        text: "RLAARLO Innovation Technology Co., Ltd. is committed to becoming the world's premier RC model brand. Through exceptional product design and quality, we aim to stand out in a competitive market.",
      },
      {
        heading: "Market Expansion",
        text: "Expanding globally across 100+ regions, including Europe, America, Japan, South Korea, Southeast Asia, Australia, and the Middle East, by establishing localized sales and service teams.",
      },
    ],
  },
  {
    title: "2025–2027: Boundary-Breaking & Symbiosis",
    image: aboutImages.technology,
    imageSide: "left",
    content: [
      {
        heading: "Smart Manufacturing",
        text: "RLAARLO Industrial Co., Ltd. is constructing an RC smart industrial park, integrating advanced automation and digital management systems to achieve end-to-end intelligent production.",
      },
      {
        heading: "Education Empowerment",
        text: "RLAARLO Culture & Education Technology Co., Ltd. focuses on RC model-based STEM education. We develop engaging curricula and hands-on projects to inspire youth interest in technology.",
      },
      {
        heading: "Cultural Cultivation",
        text: "RLAARLO Culture & Media Co., Ltd. organizes RC competitions, fostering sportsmanship and teamwork while merging RC models with cultural influence.",
      },
    ],
  },
  {
    title: "2028–2030: Leadership & Transcendence",
    image: aboutImages.roadmap,
    imageSide: "right",
    content: [
      {
        heading: "Technological Breakthroughs",
        text: "RLAARLO Technology Co., Ltd. prioritizes R&D in power chips, remote control, AI autonomy, and electronic systems. Our innovations will propel RC models toward smarter, high-performance futures.",
      },
      {
        heading: "Ecosystem Development",
        text: "RLAARLO Network Technology Co., Ltd. is building an RC ecosystem platform integrating news, media, and e-commerce.",
      },
      {
        heading: "Diverse Expansion",
        text: "RLAARLO Cultural Real Estate Co., Ltd. develops RC-themed projects and science museums to elevate public understanding of tech culture.",
      },
    ],
  },
];
