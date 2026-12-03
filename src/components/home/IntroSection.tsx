
import { homeIntro } from "@/constant/Home-Data";

export default function IntroSection() {
  return (
    <div className="flex flex-col items-center px-4 text-gray-800 sm:px-6">
      <h2 className="mt-8 max-w-full text-center text-2xl font-bold tracking-wide sm:mt-10 sm:text-3xl">
        {homeIntro.heading}
      </h2>

      <p className="mt-4 w-full max-w-130 text-center text-base leading-6 sm:text-xl sm:leading-normal">
        <span className="font-bold">{homeIntro.brand}</span>{" "}
        {homeIntro.description}
      </p>
    </div>
  );
}
