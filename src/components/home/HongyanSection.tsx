
import { hongyanData, homeLearnMoreText } from "@/constant/Home-Data";

export default function HongyanSection() {
  return (
    <section className="mx-auto mt-12 grid h-auto w-full max-w-314 grid-cols-1 items-stretch bg-[#f1f1f1] sm:mt-16 lg:mt-20 lg:h-90 lg:grid-cols-2">
      <div className="flex h-64 min-h-0 items-center justify-center bg-white sm:h-80 lg:h-full">
        <img
          src={hongyanData.image}
          alt={hongyanData.imageAlt}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex h-full flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-16 lg:py-12">
        <p className="text-xs font-bold tracking-[2px] text-gray-700 sm:text-sm sm:tracking-[3px]">
          {hongyanData.category}
        </p>

        <h2 className="mt-2 text-2xl font-bold leading-tight text-gray-800 sm:text-3xl">
          {hongyanData.heading}
        </h2>

        <a
          href={hongyanData.learnMore}
          className="group relative mt-7 flex w-full max-w-53.75 items-center justify-between pb-3 text-base font-bold text-gray-800 transition-colors hover:text-gray-700 sm:mt-10"
        >
          {homeLearnMoreText}
          <span className="text-xl">→</span>
          <span className="absolute bottom-0 left-0 h-px w-full bg-black group-hover:hidden" />
          <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-700 ease-out group-hover:scale-x-100" />
        </a>
      </div>
    </section>
  );
}
