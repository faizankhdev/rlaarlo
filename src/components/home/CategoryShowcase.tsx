import { categories } from "@/constant/Home-Data";



export default function CategoryShowcase() {
  return (
    <section className="mx-auto grid w-full max-w-318 grid-cols-1 gap-7.5 px-6 py-16 md:grid-cols-2">
      {categories.map((category) => (
        <a
          key={category.title}
          href={category.link}
          className="group relative block aspect-1.75/1 w-full overflow-hidden"
        >
          <img
            src={category.image}
            alt={category.imageAlt}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute bottom-0 left-0 flex w-full flex-col items-center px-4 pb-6 text-center text-white">
            <p className="text-sm font-semibold sm:text-base">
              {category.description}
            </p>

            <h2 className="relative mt-4 text-3xl font-bold sm:text-4xl">
              {category.title}

              <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
            </h2>
          </div>
        </a>
      ))}
    </section>
  );
}
