import Typed from "typed.js";
import { ButtonOutline, ButtonPrimary } from "./Button";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Hero = () => {
  // Create reference to store the DOM element containing the animation
  const el = useRef(null);
  const portfolio = useSelector((s) => s.portfolio.portfolio);

  const navigate = useNavigate();
  const handleBuildClick = (path) => () => {
    navigate(path);
  };

  useEffect(() => {
    console.log("Hero ",portfolio);
    
    const typed = new Typed(el?.current, {
      strings: [
      `${portfolio?.user?.firstName || ""} ${portfolio?.user?.lastName || ""}`,
      portfolio?.designation || "",
      `${portfolio?.yearsExperience || 0}+ Years Experience`,
      ],
      typeSpeed: 50,
      backSpeed: 0,
      fadeOut: true,
      loop: true,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return (
    <section id="home" className="pt-28 lg:pt-36">
      <div className="container items-center lg:grid lg:grid-cols-2 lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <figure className="img-box w-9 h-9 rounded-lg">
              <img
                src="/images/vivek.jpg"
                width={40}
                height={40}
                alt="Vivek Kalal Portrait"
                className="img-cover"
              />
            </figure>

            <div className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
              <span className="relative w-2 h-2 rounded-full bg-emerald-400">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping"></span>
              </span>
              Working As A {portfolio?.designation}
            </div>
          </div>
          <span
            className="headline-1 max-w-[15ch] sm:max-w-[20ch] lg:max-w-[15ch] mt-5 mb-8 lg:mb-10"
            ref={el}
          ></span>
          <h2 className="max-w-[15ch] sm:max-w-full lg:max-w-full mt-5 mb-8 lg:mb-10">
            {portfolio?.about}
          </h2>
          <div className="flex ietms-center gap-3">
            <ButtonPrimary label="Download CV" icon="download" />
            <ButtonOutline
              label="Scroll Down"
              icon="arrow_downward"
              href="#about"
            />
            <ButtonOutline
              label="Build Your Own Portfolio"
              icon="arrow_downward"
              onClick={handleBuildClick("/user-info")}
            />
          </div>
        </div>

        <div className="hidden lg:block">
          <figure className="w-full max-w-[480px] ml-auto bg-gradient-to-t from-sky-400 via-25% via-sky-400/40 to-65% rounded-[60px] overflow-hidden">
            <img
              src="/images/vivek.jpg"
              width={656}
              height={800}
              alt="Vivek Kalal"
              className="w-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
