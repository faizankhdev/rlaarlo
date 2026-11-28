import { homeIntro } from "@/constant/HomeData";

export default function IntroSection() {
  return (
    <div className="flex flex-col items-center px-4 text-gray-800">
      <h2 className="mt-10 text-center text-3xl font-bold tracking-wide">
        {homeIntro.heading}
      </h2>

      <p className="mt-4 w-full max-w-130 text-center text-xl">
        <span className="font-bold">{homeIntro.brand}</span>{" "}
        {homeIntro.description}
      </p>
    </div>
  );
}
