
export const homeIntro = {
  heading: "YOUR JOURNEY INTO THE RC WORLD STARTS HERE",
  brand: "RLAARLO",
  description:
    "aims to open the RC world to all people, regardless of their age, gender, knowledge, and skill. Let them enjoy the charm of racing, learn new skills, and share the passion of the RC world with others.",
};

export const homeVideos = {
  rally: {
    videoId: "GjjYF-FTi4k",
    title: "RLAARLO RC Rally Car Video",
    category: "RC RALLY",
    heading: "1/7 Mitsubishi EVO VI TME Rally Car",
    description:
      "Officially licensed by Mitsubishi, faithfully recreating the legendary EVO VI 5 Tommi Mäkinen Edition in 1/7 scale with authentic body details and iconic WRC styling.",
    image: "/images/homepageimages/journeyimages/image5.webp",
    imageAlt: "RLAARLO RC Rally Car",
    learnMore: "/",
  },

  dragonScale: {
    videoId: "29BxteIca2Q",
    title: "RLAARLO Dragon Scale Knight Video",
    category: "RC BUGGY",
    heading: "1/8 Racing Buggy Dragon Scale Knight",
    description:
      "Every detail of the DSK has been meticulously designed to deliver stable, high-performance racing capabilities. With its innovative design, premium materials, and track-proven performance, the DSK is the ultimate choice for racers eager to dominate the track.",
    image: "/images/homepageimages/journeyimages/image6.webp",
    imageAlt: "1/8 Racing Buggy Dragon Scale Knight",
    learnMore: "/",
  },
};

export const hongyanData = {
  category: "HONGYAN",
  heading: "152mm Howitzer Towed Gun Model",
  image: "/images/homepageimages/hongyanimage/image7.webp",
  imageAlt: "152mm Howitzer Towed Gun Model",
  learnMore: "/",
};

export const homeLearnMoreText = "Learn More";

export const favoriteProducts = [
  {
    id: 1,
    name: "1/6 Dual-Motor Brushless RTR RC Speed On-Road Car | AK-962 PRO",
    image: "/images/homepageimages/favoriteimages/image8.webp",
    hoverImage: "/images/homepageimages/favoriteimages/image9.webp",
    price: 999.99,
  },
  {
    id: 2,
    name: "1/6 4WD Brushless RTR RC Speed Run On-Road Car | AK-962",
    image: "/images/homepageimages/favoriteimages/image10.webp",
    hoverImage: "/images/homepageimages/favoriteimages/image11.webp",
    price: 749.99,
  },
  {
    id: 3,
    name: "1/10 RWD RTR Brushless RC Drift Car | TXD-A90",
    image: "/images/homepageimages/favoriteimages/image12.webp",
    hoverImage: "/images/homepageimages/favoriteimages/image13.webp",
    price: 329.99,
    oldPrice: 349.99,
    discount: "-$20.00 USD",
    reviews: 81,
  },
  {
    id: 4,
    name: "1/10 RWD RTR Brushless RC Drift Car | TXD-964",
    image: "/images/homepageimages/favoriteimages/image14.webp",
    hoverImage: "/images/homepageimages/favoriteimages/image15.webp",
    price: 329.99,
    oldPrice: 349.99,
    discount: "-$20.00 USD",
    reviews: 81,
  },
  {
    id: 5,
    name: "Mitsubishi Licensed Rally Car",
    image: "/images/homepageimages/favoriteimages/image16.webp",
    hoverImage: "/images/homepageimages/favoriteimages/image17.webp",
    price: 599.99,
    oldPrice: 649.99,
    discount: "-$50.00 USD",
    reviews: 81,
  },
  {
    id: 6,
    name: "1/8 Racing Buggy Dragon Scale Knight",
    image: "/images/homepageimages/favoriteimages/image18.webp",
    hoverImage: "/images/homepageimages/favoriteimages/image19.webp",
    price: 499.99,
    reviews: 81,
  },
  {
    id: 7,
    name: "1/8 4WD Brushless RC Buggy",
    image: "/images/homepageimages/favoriteimages/image20.webp",
    hoverImage: "/images/homepageimages/favoriteimages/image21.webp",
    price: 399.99,
    reviews: 81,
  },
  {
    id: 8,
    name: "RC Racing Car | RLAARLO",
    image: "/images/homepageimages/favoriteimages/image22.webp",
    hoverImage: "/images/homepageimages/favoriteimages/image23.webp",
    price: 299.99,
    reviews: 81,
  },
];


export const categories = [
  {
    image: "/images/homepageimages/categoryimages/image1.webp",
    imageAlt: "Rlaarlo RC Car",
    description:
      "Track? Off-road? Rlaarlo RC cars, there's one for you",
    title: "RC CAR",
    link: "/collections/rc-cars",
  },
  {
    image: "/images/homepageimages/categoryimages/image2.webp",
    imageAlt: "Rlaarlo RC Parts",
    description:
      "Conversion kits to keep your RC car at the top of its game",
    title: "RC PARTS",
    link: "/collections/rc-parts",
  },
];



type ProductSliderItem = {
  id: number;
  brand: string;
  name: string;
  image: string;
  hoverImage?: string;
  reviews?: number;
  discount?: string;
  oldPrice?: string;
  price: string;
  link: string;
};

export const productSliderData: ProductSliderItem[] = [
  {
    id: 1,
    brand: "RLAARLO",
    name: "4278-2050KV Sensored Brushless Motor for RC Cars",
    image: "/images/homepageimages/productsliderimages/image1.webp",
    hoverImage: "/images/homepageimages/productsliderimages/image2.webp",
    reviews: 2,
    price: "99.99",
    link: "/products/4278-2050kv-sensored-brushless-motor",
  },
  {
    id: 2,
    brand: "RLAARLO",
    name: "160A Sensored Brushless ESC for RC Cars",
    image: "/images/homepageimages/productsliderimages/image3.webp",
    // Is product ki hover image nahi hai
    price: "169.99",
    link: "/products/160a-sensored-brushless-esc",
  },
  {
    id: 3,
    brand: "RLAARLO",
    name: "4274-2050KV Sensorless Brushless Motor RC Cars",
    image: "/images/homepageimages/productsliderimages/image4.webp",
    price: "99.99",
    link: "/products/4274-2050kv-sensorless-brushless-motor-rc-cars",
  },
  {
    id: 4,
    brand: "RLAARLO",
    name: "180A Sensorless Brushless ESC RC Cars",
    image: "/images/homepageimages/productsliderimages/image5.webp",
    price: "159.99",
    link: "/products/180a-sensorless-brushless-esc",
  },
  {
    id: 5,
    brand: "RLAARLO",
    name: "RC CAR Simulated Climbing Metal Trailer Hitch For JK07PRO",
    image: "/images/homepageimages/productsliderimages/image6.webp",
    hoverImage:"/images/homepageimages/productsliderimages/image7.webp",
    price: "29.99",
    link: "/products/rc-car-metal-transmission",
  },
  {
    id: 6,
    brand: "RLAARLO",
    name: "Aluminum Brake Disc and Calliper Set For 1/10 RC Rally Car",
    image: "/images/homepageimages/productsliderimages/image8.webp",
    price: "189.99",
    link: "/collections/rc-parts",
  },
  {
    id: 7,
    brand: "RLAARLO",
    name: "Aluminum Rear Steering Hub For RZ001 and XTS-F10",
    image: "/images/homepageimages/productsliderimages/image9.webp",
    price: "39.99",
    link: "/collections/rc-parts",
  },{
    id: 8,
    brand: "RLAARLO",
    name: "RC Car Upgrade Parts Set",
    image: "/images/homepageimages/productsliderimages/image9.webp",
    price: "39.99",
    link: "/collections/rc-parts",
  },
];
