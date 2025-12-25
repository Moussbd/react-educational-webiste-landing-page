import { heroLogos } from "../constant/data";
import { RiPlayFill } from "@remixicon/react";
import Marquee from "react-fast-marquee";

// import motion
import { motion } from "motion/react";
import * as variants from "../motion/animation";

export default function Hero() {
  return (
    <section className="container">
      {/* content */}
      <motion.div
        variants={variants.stagerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mt-12.5 text-center md:mt-20"
      >
        {/* title */}
        <div className="pd-8 relative mx-auto max-w-max pl-8">
          <motion.span
            variants={variants.fadeInUp}
            className="absolute top-0 left-0"
          >
            <img
              src="images/shape-1.png"
              alt="title shape"
              width={39}
              height={43}
            />
          </motion.span>
          <motion.div
            variants={variants.fadeInUp}
            className="bg-white-90 border-white-95 mx-auto flex max-w-max flex-wrap items-center justify-center gap-2.5 rounded-lg border p-3.5 text-center"
          >
            <span className="">
              <img
                src="images/shape-2.png"
                alt="title shape"
                width={48}
                height={48}
              />
            </span>
            <h1 className="text-2xl md:text-4xl">
              <span className="text-orange-50">Unlock</span> Your Creative
              Potential
            </h1>
          </motion.div>
        </div>
        <motion.p
          variants={variants.fadeInUp}
          className="mt-4 text-2xl font-medium md:text-[28px]"
        >
          with Online Design and Development Courses.
        </motion.p>
        <motion.p variants={variants.fadeInUp}>
          Learn from Industry Experts and Enhance Your Skills.
        </motion.p>
        {/* btn wrapper */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            variants={variants.fadeInUp}
            className="primary-btn max-sm:w-[80%]"
          >
            Explore Courses
          </motion.button>
          <motion.button
            variants={variants.fadeInUp}
            className="secondary-btn max-sm:w-[80%]"
          >
            View Pricing
          </motion.button>
        </div>

        {/* client logo */}
        <motion.div
          variants={variants.fadeInUp}
          className="relative mt-8 overflow-hidden lg:mt-25"
        >
          <Marquee pauseOnHover={true}>
            {heroLogos.map((logo) => (
              // logo
              <div className="px-14 py-5" key={logo.id}>
                <img src={logo.img} alt="logo" width={logo.width} height={28} />
              </div>
            ))}
          </Marquee>
          {/* left gradient */}
          <div className="from-white-97 via-white-97/80 pointer-events-none absolute top-0 left-0 z-10 h-full w-24 bg-linear-to-r to-transparent"></div>
          {/* right gradient */}
          <div className="from-white-97 via-white-97/80 pointer-events-none absolute top-0 right-0 z-10 h-full w-24 bg-linear-to-l to-transparent"></div>
        </motion.div>
      </motion.div>
      {/* banner */}
      <motion.figure
        variants={variants.fadeInUp}
        className="relative mx-auto mt-10 h-125 w-full max-w-230 overflow-hidden rounded-xl md:mt-14 lg:mt-12.5"
      >
        <img
          src="images/hero-banner.png"
          alt="hero banner"
          width={940}
          height={500}
          className="h-full w-full object-cover"
        />
        {/* dark overlay */}
        <div className="absolute inset-0 z-10 bg-black/20"></div>
        {/* play btn */}
        <div className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
          <span className="play-btn flex h-16 w-16 items-center justify-center rounded-full bg-white">
            <RiPlayFill size={30} />
          </span>
        </div>
      </motion.figure>
    </section>
  );
}
