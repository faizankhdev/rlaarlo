
import Image from "next/image";

import {
  aboutImages,
  roadmap,
} from "@/constant/About-Page-Data";

export default function AboutPage() {
  return (
    <main className="w-full overflow-hidden bg-[#f7f7f7] text-[#222]">

      {/* ================= HERO BANNER ================= */}

      <section className="relative h-[260px] w-full sm:h-[340px] md:h-[500px] lg:h-[580px]">
        <Image
          src={aboutImages.hero}
          alt="RLAARLO Company"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* ================= THE BIRTH OF RLAARLO ================= */}

      <section className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-7 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-2 md:gap-10 md:px-10 md:py-14 lg:gap-16 lg:py-20">

        <div className="relative h-[230px] w-full sm:h-[300px] md:h-[330px] lg:h-[390px]">
          <Image
            src={aboutImages.birth}
            alt="The Birth of RLAARLO"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl md:mb-5">
            The Birth of RLAARLO
          </h2>

          <p className="mb-4 text-sm leading-6 text-gray-700">
            Passion is the spirit of life, and perseverance is the wing of
            dreams. Edison Rao, the founder of RLAARLO, was captivated as a
            child by a remote-controlled car displayed in a shop window.
            Like a beam of light, it ignited his longing for speed and
            adventure.
          </p>

          <p className="text-sm leading-6 text-gray-700">
            In 2021, driven by an unwavering enthusiasm for RC models,
            Edison Rao established RLAARLO. The brand name ingeniously
            blends his surname "RAO" with "RLAARLO", symbolizing a powerful
            exploration of the RC realm. Since its founding, RLAARLO has
            relentlessly broken through technical barriers and dismantled
            cost constraints, transforming model cars from unattainable
            luxuries into accessible symbols of technological culture for all.
          </p>
        </div>

      </section>

      {/* ================= TECHNOLOGY AND CULTURE ================= */}

      <section className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-2 md:gap-10 md:px-10 md:py-14 lg:gap-20 lg:py-16">

        <div>
          <h2 className="mb-5 max-w-[500px] text-2xl font-bold leading-tight sm:text-3xl">
            Reshaping Ecosystems with Technology, Defining Futures with Culture
          </h2>

          <div className="space-y-4 text-sm leading-6 text-gray-700">

            <p>
              <strong>Setting Technical Benchmarks:</strong> Pioneering the
              application of AI, power chips, remote control and other advanced
              technologies in the RC field to inject continuous vitality into
              industry progress.
            </p>

            <p>
              <strong>Igniting Cultural Momentum:</strong> Building an ecosystem
              that unites racing, art, and education, fostering harmony between
              technology and humanity to create innovative compositions.
            </p>

            <p>
              <strong>Creating Social Value:</strong> Driving high-quality
              industry development through technological advancement,
              bolstering national confidence in innovation, and showcasing
              Chinese enterprises' ingenuity to the world.
            </p>

          </div>
        </div>

        {/* TECHNOLOGY IMAGE COLLAGE */}

        <div className="relative mx-auto h-[280px] w-full max-w-[550px] sm:h-[350px] md:h-[380px] lg:h-[420px]">

          <div className="absolute left-0 top-0 h-[65%] w-[45%] overflow-hidden rounded-md">
            <Image
              src={aboutImages.technology}
              alt="RLAARLO Technology"
              fill
              sizes="30vw"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-0 right-0 h-[75%] w-[65%] overflow-hidden rounded-md shadow-xl">
            <Image
              src={aboutImages.birth}
              alt="RLAARLO RC Development"
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>

        </div>
      </section>

      {/* ================= STRATEGIC ROADMAP INTRO ================= */}

      <section className="px-4 pb-10 pt-8 text-center sm:px-6 sm:pb-12">

        <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
          RLAARLO Strategic Roadmap
        </h2>

        <p className="mx-auto mt-4 max-w-[700px] text-sm leading-6 text-gray-600">
          Guided by technological tides and the power of dreams, RLAARLO
          has charted a grand strategic blueprint to advance innovation in
          the RC model industry and forge a new ecosystem integrating
          technology, culture, and diverse values.
        </p>

      </section>

      {/* ================= ROADMAP TIMELINE ================= */}

      <section className="flex w-full flex-col gap-y-6 sm:gap-y-8">

        {roadmap.map((item) => (
          <div
            key={item.title}
            className="grid grid-cols-1 md:grid-cols-2"
          >

            {/* TEXT */}

            <div
              className={`flex min-h-0 flex-col justify-center bg-[#ededed] px-5 py-9 sm:px-8 sm:py-10 md:min-h-[350px] md:px-10 md:py-12 lg:px-14 ${
                item.imageSide === "left"
                  ? "md:order-2"
                  : "md:order-1"
              }`}
            >

              <h3 className="mb-6 text-xl font-bold sm:text-2xl md:mb-7">
                {item.title}
              </h3>

              <div className="space-y-5">

                {item.content.map((content) => (
                  <div key={content.heading}>

                    <h4 className="mb-1 text-sm font-bold">
                      {content.heading}
                    </h4>

                    <p className="text-xs leading-5 text-gray-700 sm:text-sm sm:leading-6">
                      {content.text}
                    </p>

                  </div>
                ))}

              </div>
            </div>

            {/* ROADMAP IMAGE */}

            <div
              className={`relative h-[220px] w-full sm:h-[280px] md:h-[250px] lg:h-[300px] ${
                item.imageSide === "left"
                  ? "md:order-1"
                  : "md:order-2"
              }`}
            >

              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

          </div>
        ))}

      </section>

      {/* ================= FINAL MESSAGE ================= */}

      <section className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-7 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-2 md:gap-10 md:px-10 lg:py-20">

        <div>
          <h2 className="mb-5 text-2xl font-bold sm:text-3xl">
            Exciting Updates Are on the Way
          </h2>

          <p className="text-sm leading-6 text-gray-600">
            We continue to push boundaries, explore new possibilities and
            bring innovative RC experiences to enthusiasts around the world.
          </p>
        </div>

        <div className="relative h-[220px] w-full sm:h-[280px] md:h-[330px]">
          <Image
            src={aboutImages.hero}
            alt="RLAARLO Future"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>

      </section>

      {/* ================= BOTTOM CTA ================= */}

      <section className="relative flex h-[300px] w-full items-center justify-center sm:h-[380px] md:h-[520px]">

        <Image
          src={aboutImages.birth}
          alt="RLAARLO RC Cars"
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 px-4 text-center text-white sm:px-6">

          <h2 className="mb-6 text-2xl font-bold sm:mb-7 sm:text-3xl md:text-5xl">
            Turning Dreams Into Reality
          </h2>

          <a
            href="/about"
            className="inline-block bg-white px-5 py-3 text-[10px] font-bold tracking-[1.5px] text-black transition-colors duration-300 hover:bg-black hover:text-white sm:px-8 sm:py-4 sm:text-xs sm:tracking-[2px]"
          >
            DISCOVER OUR TEAM AND FACTORY
          </a>

        </div>

      </section>

    </main>
  );
}
