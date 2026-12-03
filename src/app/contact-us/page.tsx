
import Image from "next/image";
import {
  FaFacebookF,
  FaPinterestP,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";
import { LuMusic2 } from "react-icons/lu";

export default function ContactUsPage() {
  return (
    <main className="w-full overflow-hidden bg-[#f7f7f7] text-[#222]">

      {/* HERO / COMMUNITY SECTION */}
      <section className="relative flex min-h-[420px] w-full items-center justify-center py-12 sm:min-h-[500px] md:min-h-[800px] md:py-16">

        <Image
          src="/images/contact-page-images/image1.webp"
          alt="RLAARLO Community"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 mx-auto max-w-[850px] px-5 text-center text-white sm:px-8">

          <p className="text-xs leading-6 sm:text-sm md:text-base">
            At RLAARLO, we value every RC enthusiast and take pride in
            providing exceptional service. Whether you have questions or
            concerns about our products or services, we are happy to help.
          </p>

          <p className="mt-5 text-xs leading-6 sm:mt-7 sm:text-sm md:text-base">
            We also welcome you to join our community and use the
            <span className="font-bold text-[#d8ef00]"> #RLAARLO </span>
            tag on all platforms. This is a great opportunity to exchange
            ideas with like-minded people. We are committed to learning
            and growing together with RC enthusiasts and look forward to
            your feedback.
          </p>

          <a
            href="#contact-form"
            className="mt-7 inline-flex rounded-lg bg-white px-8 py-4 text-xs font-bold tracking-[2px] text-black transition-colors duration-300 hover:bg-black hover:text-white sm:mt-8 sm:px-12 sm:py-5 sm:text-[14px]"
          >
            OUR COMMUNITY
          </a>

        </div>
      </section>

      {/* CONTACT US SECTION */}
      <section className="mx-auto max-w-[1500px] px-5 py-8 sm:px-7 sm:py-10 md:px-10 lg:px-12 lg:py-12">

        <h1 className="mb-5 text-2xl font-bold sm:mb-6 sm:text-3xl md:text-4xl">
          Contact US
        </h1>

        {/* BUSINESS HOURS */}
        <div className="space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">

          <p className="font-bold text-black">
            Business Hours:
          </p>

          <p>
            Mon - Fri, 9:00am - 18:00pm (GMT +8.00)
          </p>

          <p>
            You could place your order at any time as you like, and our
            order fulfillment department which service all year round
            will deal with it and send out your items as soon as possible.
          </p>

          <p className="font-bold italic text-black">
            Your satisfaction is our final goal!
          </p>

          <p>
            If you have any question before/during/after purchasing items
            or any suggestions and comments, review the information below
            to contact us so that we can help you find solutions!
          </p>

          <p>
            <strong className="text-black">Note:</strong> For any after-sales
            questions, please kindly attach your order number.
          </p>

          <p className="pt-3">
            We will reply your Email within 12–24 working hours.
          </p>

        </div>

        {/* FORM AND CONTACT DETAILS */}
        <div
          id="contact-form"
          className="mt-5 grid grid-cols-1 gap-10 sm:mt-6 md:grid-cols-[2.2fr_1fr] md:gap-12 lg:mt-4 lg:gap-20"
        >

          {/* CONTACT FORM */}
          <div className="min-w-0">

            <h3 className="mb-4 text-xs font-bold">
              Leave Us a Message Below:
            </h3>

            <form className="space-y-3">

              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className="h-[42px] w-full border border-[#777] bg-transparent px-3 text-xs outline-none transition-colors focus:border-black"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="h-[42px] w-full border border-[#777] bg-transparent px-3 text-xs outline-none transition-colors focus:border-black"
              />

              <textarea
                name="comment"
                placeholder="Comment"
                required
                rows={4}
                className="min-h-[100px] w-full resize-y border border-[#777] bg-transparent px-3 py-3 text-xs outline-none transition-colors focus:border-black"
              />

              <button
                type="submit"
                className="mt-3 bg-[#29252a] px-7 py-3 text-[11px] font-bold tracking-[2px] text-[#d8ef00] transition-colors duration-300 hover:bg-black sm:px-8"
              >
                SEND MESSAGE
              </button>

            </form>

            <p className="mt-4 text-[10px] leading-5 text-gray-600 sm:text-[11px]">
              This site is protected by hCaptcha and the hCaptcha
              <a href="#" className="mx-1 underline">
                Privacy Policy
              </a>
              and
              <a href="#" className="mx-1 underline">
                Terms of Service
              </a>
              apply.
            </p>

          </div>

          {/* CONTACT INFORMATION */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:flex md:flex-col md:gap-6 md:pt-7">

            <div>
              <h3 className="mb-1 text-base font-bold">
                Customer Service
              </h3>
              <a
                href="mailto:Support@rlaarlo.com"
                className="break-all text-xs text-gray-600 hover:text-black"
              >
                Support@rlaarlo.com
              </a>
            </div>

            <div>
              <h3 className="mb-1 text-base font-bold">
                Business
              </h3>
              <a
                href="mailto:Business@rlaarlo.com"
                className="break-all text-xs text-gray-600 hover:text-black"
              >
                Business@rlaarlo.com
              </a>
            </div>

            <div>
              <h3 className="mb-1 text-base font-bold">
                Cooperation
              </h3>
              <a
                href="mailto:Cooperation@rlaarlo.com"
                className="break-all text-xs text-gray-600 hover:text-black"
              >
                Cooperation@rlaarlo.com
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div className="sm:col-span-2 md:col-span-1">
              <h3 className="mb-4 text-base font-bold">
                Follow us
              </h3>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">

                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 hover:bg-gray-800 hover:text-white"
                >
                  <FaFacebookF size={15} />
                </a>

                <a
                  href="#"
                  aria-label="Pinterest"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 hover:bg-gray-800 hover:text-white"
                >
                  <FaPinterestP size={15} />
                </a>

                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 hover:bg-gray-800 hover:text-white"
                >
                  <FaInstagram size={15} />
                </a>

                <a
                  href="#"
                  aria-label="TikTok"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 hover:bg-gray-800 hover:text-white"
                >
                  <LuMusic2 size={15} />
                </a>

                <a
                  href="#"
                  aria-label="YouTube"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 hover:bg-gray-800 hover:text-white"
                >
                  <FaYoutube size={15} />
                </a>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* OUR STORE SECTION */}
      <section className="relative flex min-h-[400px] w-full items-center px-5 py-10 sm:px-7 sm:py-12 md:min-h-[500px] md:px-10 lg:min-h-[580px] lg:px-12">

        <Image
          src="/images/contact-page-images/image2.webp"
          alt="RLAARLO Store"
          fill
          sizes="100vw"
          className="object-cover"
        />

        {/* STORE INFORMATION CARD */}
        <div className="relative z-10 w-full max-w-[300px] bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-6">

          <h2 className="mb-4 text-xl font-bold">
            Our Store
          </h2>

          <div className="space-y-1 text-xs leading-[18px] text-gray-700">

            <p>
              No. 796, Jihua Road, Yousong Community, Longhua Street,
              Longhua District
            </p>

            <p>City: Shenzhen</p>
            <p>Province: Guangdong</p>
            <p>Country: China</p>
            <p>Postal Code: 518000</p>

            <p className="pt-3">
              Mon - Fri, 9:00am - 18:00pm
            </p>

            <p>(GMT +8.00)</p>

          </div>

        </div>
      </section>

    </main>
  );
}
