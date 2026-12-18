
import React from "react";
import { FooterLink2 } from "../../data/footer-links";
import { Link } from "react-router-dom";
import { ImGithub, ImLinkedin2 } from "react-icons/im";

// Images
import EduNovaLogo from "../../assets/Logo-Full-Light.png";

// Footer data
const BottomFooter = ["Privacy Policy", "Cookie Policy", "Terms"];

const Resources = [
  "Articles",
  "Blog",
  "Chart Sheet",
  "Code challenges",
  "Docs",
  "Projects",
  "Videos",
  "Workspaces",
];

const Plans = ["Paid memberships", "For students", "Business solutions"];
const Community = ["Forums", "Chapters", "Events"];

const headingStyle =
  "text-white font-semibold text-[16px] mb-3";

const linkStyle =
  "text-[#D6CCC3] text-[14px] cursor-pointer hover:text-[#F47721] transition-colors duration-200";

const Footer = () => {
  return (
    <footer className="mx-4 mb-8 overflow-hidden rounded-2xl border border-[#51463E] bg-[#29231F] sm:mx-7">
      <div className="relative mx-auto flex w-11/12 max-w-maxContent items-center justify-between gap-8 py-12 text-[#D6CCC3] lg:flex-row">
        <div className="flex w-full flex-col border-b border-[#51463E] pb-8 lg:flex-row">

          {/* Section 1 */}
          <div className="flex flex-wrap justify-between gap-5 pl-1 lg:w-1/2 lg:border-r lg:border-[#51463E] lg:pr-6">

            {/* Company */}
            <div className="mb-7 flex w-[30%] flex-col gap-3">
              <img
                src={EduNovaLogo}
                alt="EduNova"
                className="mb-2 w-full max-w-[150px] object-contain"
              />

              <h1 className={headingStyle}>Company</h1>

              <div className="flex flex-col gap-2">
                {["About", "Careers", "Affiliates"].map((ele, i) => (
                  <div key={i} className={linkStyle}>
                    <Link to={ele.toLowerCase()}>{ele}</Link>
                  </div>
                ))}
              </div>

              {/* Social Icons */}
              <div className="mt-3 flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/aditya-kumar-1aaa17348"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-[#D6CCC3] transition-colors duration-200 hover:text-[#F47721]"
                >
                  <ImLinkedin2 size={19} />
                </a>

                <a
                  href="https://github.com/adityakumar88813-glitch"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-[#D6CCC3] transition-colors duration-200 hover:text-[#F47721]"
                >
                  <ImGithub size={19} />
                </a>
              </div>
            </div>

            {/* Resources */}
            <div className="mb-7 w-[48%] lg:w-[30%]">
              <h1 className={headingStyle}>Resources</h1>

              <div className="mt-2 flex flex-col gap-2">
                {Resources.map((ele, index) => (
                  <div key={index} className={linkStyle}>
                    <Link to={ele.split(" ").join("-").toLowerCase()}>
                      {ele}
                    </Link>
                  </div>
                ))}
              </div>

              <h1 className={`${headingStyle} mt-7`}>Support</h1>

              <div className={linkStyle}>
                <Link to="/help-center">Help Center</Link>
              </div>
            </div>

            {/* Plans and Community */}
            <div className="mb-7 w-[48%] lg:w-[30%]">
              <h1 className={headingStyle}>Plans</h1>

              <div className="mt-2 flex flex-col gap-2">
                {Plans.map((ele, index) => (
                  <div key={index} className={linkStyle}>
                    <Link to={ele.split(" ").join("-").toLowerCase()}>
                      {ele}
                    </Link>
                  </div>
                ))}
              </div>

              <h1 className={`${headingStyle} mt-7`}>Community</h1>

              <div className="mt-2 flex flex-col gap-2">
                {Community.map((ele, index) => (
                  <div key={index} className={linkStyle}>
                    <Link to={ele.split(" ").join("-").toLowerCase()}>
                      {ele}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="flex flex-wrap justify-between gap-5 pl-1 pt-5 lg:w-1/2 lg:pl-6 lg:pt-0">
            {FooterLink2.map((ele, i) => (
              <div key={i} className="mb-7 w-[45%] lg:w-[30%]">
                <h1 className={headingStyle}>{ele.title}</h1>

                <div className="mt-2 flex flex-col gap-2">
                  {ele.links.map((link, index) => (
                    <div key={index} className={linkStyle}>
                      <Link to={link.link} className={linkStyle}>
  {link.title}
</Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-5 pb-8 text-sm text-[#D6CCC3] lg:flex-row">

        {/* Policies */}
        <div className="flex flex-wrap items-center justify-center">
          {BottomFooter.map((ele, ind) => (
            <div
              key={ind}
              className={`px-3 transition-colors duration-200 hover:text-[#F47721] ${
                BottomFooter.length - 1 === ind
                  ? ""
                  : "border-r border-[#51463E]"
              }`}
            >
              <Link to={ele.split(" ").join("-").toLowerCase()}>
                {ele}
              </Link>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center gap-1 text-center sm:flex-row">
          <div className="flex items-center">
            <span>Made with ❤️</span>

            <a
              to="https://www.linkedin.com/in/aditya-kumar-1aaa17348"
              target="_blank"
              className="ml-1 mr-1 font-semibold text-white transition-colors hover:text-[#F47721]"
            >
              Aditya Kumar
            </a>
          </div>

          <span>© 2026 EduNova</span>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-2">
          <a
            href="https://www.linkedin.com/in/aditya-kumar-1aaa17348"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-full p-3 text-white transition-all duration-200 hover:bg-[#51463E] hover:text-[#F47721]"
          >
            <ImLinkedin2 size={17} />
          </a>

          <a
            href="https://github.com/adityakumar88813-glitch"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-full p-3 text-white transition-all duration-200 hover:bg-[#51463E] hover:text-[#F47721]"
          >
            <ImGithub size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
