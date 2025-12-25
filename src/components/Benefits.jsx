import Title from "./Title";
import { benefitItems } from "../constant/data";
import { RiArrowRightUpLine } from "@remixicon/react";

export default function Benefits() {
  return (
    <section className="section">
      <div className="container">
        {/* title */}
        <Title
          title="Benefits"
          text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
"
          link="View All"
        />
        {/* card wrapper */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {benefitItems.map((item) => (
            // card
            <div className="flex flex-col rounded-xl bg-white p-10">
              {/* icon */}
              <div className="bg-orange-75 mx-auto mb-8 flex h-24 w-[55%] items-center justify-center rounded-xl">
                <img src={item.icon} alt={item.title} width={64} height={64} />
              </div>
              {/* content */}
              <div className="mb-4 space-y-3.5 text-center">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>

              {/* button */}
              <button className="border-white-95 mt-auto ml-auto flex h-14 w-14 items-center justify-center rounded-md border text-orange-50 transition-colors hover:bg-orange-50 hover:text-white">
                <RiArrowRightUpLine size={26} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
