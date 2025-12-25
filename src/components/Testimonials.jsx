import { testimonialsItems } from "../constant/data";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";

import Title from "./Title";

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        {/* title */}
        <Title
          title="Our Testimonials"
          text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
          link="View All"
        />
        {/* card wrapper */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          breakpoints={{
            640: {
              slidesPerView: 1,
            },
            768: { slidesPerView: 1.5 },
            1280: { slidesPerView: 2.5 },
          }}
          loop={true}
          autoplay={{
            delay: 3000,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          className="mt-14 lg:mt-16"
        >
          {testimonialsItems.map((item) => (
            //card
            <SwiperSlide
              key={item.id}
              className="border-white-95 space-y-3 rounded-[10px] border bg-white p-8 lg:p-10"
            >
              <p>{item.text}</p>
              <div className="border-t-orange-90 flex flex-wrap items-center justify-between gap-4 border-t pt-4">
                <div className="flex items-center gap-3">
                  {/* image */}
                  <div>
                    <img
                      src={item.img}
                      alt={item.author}
                      height={50}
                      width={50}
                    />
                  </div>
                  {/* author */}
                  <p className="font-medium">{item.author}</p>
                </div>
                <button className="secondary-btn">Read Full Story</button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* navigation btns */}
        <div className="mt-18 flex items-center justify-center gap-5">
          <button className="bg-orange-70 hover:bg-orange-75 active:bg-orange-75/80 prev-btn flex h-12 w-12 items-center justify-center rounded-xl transition-colors">
            <RiArrowLeftLine size={30} />
          </button>

          <button className="bg-orange-70 hover:bg-orange-75 active:bg-orange-75/80 next-btn flex h-12 w-12 items-center justify-center rounded-xl transition-colors">
            <RiArrowRightLine size={30} />
          </button>
        </div>
      </div>
    </section>
  );
}
