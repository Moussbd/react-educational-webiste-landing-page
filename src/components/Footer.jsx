import { contactInfo, footerLists, socialIcons } from "../constant/data";

export default function Footer() {
  return (
    <footer className="bg-white pt-14 pb-8">
      <div className="container">
        {/* footer top */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_0.7fr_0.7fr_0.7fr]">
          {/* footer brand */}
          <div className="">
            {/* footer logo */}
            <div className="">
              <img src="images/logo.png" alt="logo" width={150} height={150} />
            </div>
            {/* links */}
            <div className="mt-8 space-y-4">
              {contactInfo.map((item) => (
                <a
                  href="#"
                  key={item.id}
                  className="flex items-center gap-1.5 transition-colors hover:text-orange-50 hover:underline"
                >
                  {<item.icon />}
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          {/* footer list */}
          {footerLists.map((item) => (
            <div key={item.id} className="space-y-3">
              <p className="text-lg font-semibold">{item.title}</p>
              <ul className="space-y-2.5">
                {item.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href=""
                      className="transition-colors hover:text-orange-50"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {/* social profiles */}
          <div className="">
            <p className="text-lg font-semibold">Social profiles</p>
            <div className="mt-5 flex gap-3">
              {socialIcons.map((icon) => (
                <button className="secondary-btn bg-white-97 hover:bg-white-99 p-3.5 transition-all hover:shadow-md">
                  <a href="#">
                    <icon.icon />
                  </a>
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* footer bottom */}
        <p className="mt-16 text-center lg:mt-20">
          &copy; {new Date().getFullYear()} Skillbridge. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
