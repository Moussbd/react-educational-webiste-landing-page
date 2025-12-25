import { RiAddLine } from "@remixicon/react";
import { faqItems } from "../constant/data";
import Title from "./Title";
import { useState } from "react";

export default function FaqSec() {
  const [openId, setOpenId] = useState(null);

  function handleClick(id) {
    setOpenId((openId) => (openId === id ? null : id));
  }

  return (
    <section className="section pb-22.5 lg:mb-40">
      <div className="container">
        <div className="grid items-start gap-10 rounded-lg bg-white p-5 md:p-10 lg:grid-cols-[0.7fr_1fr]">
          {/* title */}
          <Title
            title="Frequently Asked Questions"
            text="Still you have any questions? Contact our Team via support@skillbridge.com"
            link="See All FAQ’s"
          />
          {/* question wrapper */}
          <div className="border-white-95 grid border p-6">
            {faqItems.map((item) => (
              // Question
              <div className="space-y-3.5" key={item.id}>
                {/* title */}
                <div className="border-b-white-95 flex items-center justify-between gap-12 border-b pb-3 md:px-5">
                  <h4 className="text-lg sm:text-xl">{item.title}</h4>
                  <button
                    className="bg-orange-75 hover:bg-orange-75/80 flex aspect-square h-10 w-10 items-center justify-center rounded-lg transition-colors"
                    onClick={() => handleClick(item.id)}
                  >
                    <RiAddLine
                      size={30}
                      className={`transition ${openId === item.id ? "rotate-45" : ""}`}
                    />
                  </button>
                </div>
                {/* text */}
                <div
                  className={`max-h-0 overflow-y-hidden transition ${openId === item.id ? "max-h-50" : ""}`}
                >
                  <p className="px-5 pb-3">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
