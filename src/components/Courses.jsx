import Title from "./Title";

import { coursesSecItems } from "../constant/data";

export default function Courses() {
  return (
    <section className="section">
      <div className="container">
        {/* title */}
        <Title
          title="Our Courses"
          text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
          link="View All"
        />
        {/* card wrapper */}
        <div className="mt-8 grid gap-5 lg:mt-16 lg:grid-cols-2">
          {coursesSecItems.map((course) => (
            // card
            <div
              className="rounded-[10px] bg-white p-7 lg:p-10"
              key={course.id}
            >
              {/* image */}
              <div className="">
                <img
                  src={course.img}
                  alt={course.title}
                  width={560}
                  height={266}
                  className="h-full w-full rounded-[10px] object-cover"
                />
              </div>
              {/* content */}
              <div className="mt-8">
                {/* tags */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {course.tags.map((tag, index) => (
                    <span
                      className="border-orange-75 bg-orange-97 mr-2 rounded-md border p-2"
                      key={index}
                    >
                      {tag.tag}
                    </span>
                  ))}
                  <p className="ml-auto font-medium">{course.instructor}</p>
                </div>
                {/* meta data */}
                <div className="my-6 space-y-1.5">
                  <h4>{course.title}</h4>
                  <p className="">{course.text}</p>
                </div>
              </div>
              {/* button */}
              <button className="bg-white-97 border-white-97 w-full rounded-md border p-3.5 transition-colors hover:border-orange-50 hover:text-orange-50">
                Get it now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
