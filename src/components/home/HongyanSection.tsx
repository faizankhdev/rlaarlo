import { hongyanData, homeLearnMoreText } from "@/constant/HomeData";

export default function HongyanSection() {
  return (
    <section className="mx-auto mt-20 grid h-90 w-full max-w-314 grid-cols-1 items-stretch bg-[#f1f1f1] md:grid-cols-2">
      <div className="flex min-h-75 items-center justify-center bg-white md:min-h-75">
        <img
          src={hongyanData.image}
          alt={hongyanData.imageAlt}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex h-full flex-col justify-center px-8 py-12 md:px-16">
        <p className="text-sm font-bold tracking-[3px] text-gray-700">
          {hongyanData.category}
        </p>
        <h2 className="mt-2 text-3xl font-bold leading-tight text-gray-800">
          {hongyanData.heading}
        </h2>
        <a
          href={hongyanData.learnMore}
          className="group relative mt-10 flex w-full max-w-53.75 items-center justify-between pb-3 text-base font-bold text-gray-800 transition-colors hover:text-gray-700"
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
