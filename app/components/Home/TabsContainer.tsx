import { motion } from "framer-motion";
import React, { useState } from "react";
import Slider from "react-slick";
import Image from "next/image";
import useThemeStore from "../../store/themeStore";

const tabsDataMobile = [
  {
    id: 1,
    label: "01",
    intro: "Artifex: AI-Driven and Faster",
    content: "End-To-End Software Design and requirement Gathering",
    imageUrl: "/images/01.png",
  },
  {
    id: 2,
    label: "02",
    content: "Features included.",
    imageUrl: "/images/Group 199.png",
  },
  {
    id: 3,
    label: "03",
    content: "Something else?",
    imageUrl: "/images/Group 200.png",
  },
  {
    id: 4,
    label: "04",
    content: "As you wish.",
    imageUrl: "/images/Group 201.png",
  },
  {
    id: 5,
    label: "05",
    content: "Will a week be enough?",
    imageUrl: "/images/Group 203.png",
  },
  {
    id: 6,
    label: "06",
    content: "We love planning.",
    imageUrl: "/images/Group 205.png",
  },
];

const slidesData = [
  { id: 1, imgSrc: "", text: "Roadmap" },
  { id: 2, imgSrc: "images/interface message box.png", text: "Prototype" },
  {
    id: 3,
    imgSrc: "/images/Website design, web page layout.png",
    text: "MVP",
  },
  { id: 4, imgSrc: "/images/Design system.png", text: "Full build" },
];
const slidesDataTwo = [
  { id: 1, imgSrc: "/images/img-slide-2.png", text: "Performance testing" },
  { id: 2, imgSrc: "/images/img-slide-2-1.png", text: "Security check" },
  { id: 3, imgSrc: "/images/img-slide-2-2.png", text: "Launch" },
];

interface TabsContainerProps {
  openRandomForm: () => void;
}

interface CSSPropertiesWithCustomProps extends React.CSSProperties {
  "--active-slide-width"?: string;
}

const TabsContainer: React.FC<TabsContainerProps> = ({ openRandomForm }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSlideTwo, setActiveSlideTwo] = useState(0);
  const [activeTabs, setActiveTabs] = useState(tabsDataMobile[0].id);
  const [isClicked, setIsClicked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const themeMode = useThemeStore((state) => state.themeMode);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    beforeChange: (current: number, next: number) => setActiveSlide(next),
    arrows: false,
    pauseOnHover: false,
    draggable: true,
  };
  const settingsTwo = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    draggable: true,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    beforeChange: (current: number, next: number) => setActiveSlideTwo(next),
    arrows: false,
    pauseOnHover: false,
    fade: true,
  };

  const Tab1 = () => (
    <div className="tabs-1">
      {themeMode === "light" ? (
        <Image
          src="/images/0011.svg"
          alt="Logo Light"
          width={400}
          height={400}
        />
      ) : (
        <Image
          src="/images/0011.svg"
          alt="Logo Dark"
          width={400}
          height={400}
        />
      )}{" "}
      <div className="flex items-start gap-3 mt-6">
        {/* Big Number */}
        <div className="text-[#1D4ED8] text-[32px] font-semibold font-segoe-ui">
          1
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-2">
          <div className="text-[24px] font-segoe-ui font-semibold text-base leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-0 self-stretch flex-grow-0">
            Pick the The Template that Matches your style
          </div>
          <div className=" text-[12px] font-segoe-ui font-normal text-sm leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-1 self-stretch flex-grow-0 pb-8">
            Choose a template that aligns with your vision to simplify
            development and bring your app idea to life faster.
          </div>
        </div>
      </div>
      {/* <p>End-To-End Software Design and requirement Gathering</p> */}
    </div>
  );

  const Tab2 = () => (
    <div className="tabs-1">
      {themeMode === "light" ? (
        <Image
          src="/images/0022.svg"
          alt="Logo Light"
          width={400}
          height={400}
        />
      ) : (
        <Image
          src="/images/0022.svg"
          alt="Logo Dark"
          width={400}
          height={400}
        />
      )}{" "}
      <div className="flex items-start gap-3 mt-6">
        {/* Big Number */}
        <div className="text-[#1D4ED8] text-[32px] font-semibold font-segoe-ui">
          2
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-2">
          <div className="text-[24px] font-segoe-ui font-semibold text-base leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-0 self-stretch flex-grow-0">
            Modify Your App Flow To Match Your Idea
          </div>
          <div className=" text-[12px] font-segoe-ui font-normal text-sm leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-1 self-stretch flex-grow-0 pb-8">
            Select the screens that best fit your idea and drag them into the
            frame to structure your app.
          </div>
        </div>
      </div>
      {/* <p>End-To-End Software Design and requirement Gathering</p> */}
    </div>
  );
  const Tab3 = () => (
    <div className="tabs-1">
      {themeMode === "light" ? (
        <Image
          src="/images/0033.svg"
          alt="Logo Light"
          width={400}
          height={400}
        />
      ) : (
        <Image
          src="/images/0033.svg"
          alt="Logo Dark"
          width={400}
          height={400}
        />
      )}{" "}
      <div className="flex items-start gap-3 mt-6">
        {/* Big Number */}
        <div className="text-[#1D4ED8] text-[32px] font-semibold font-segoe-ui">
          3
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-2">
          <div className="text-[24px] font-segoe-ui font-semibold text-base leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-0 self-stretch flex-grow-0">
            From Roadmap to Full Build
          </div>
          <div className=" text-[12px] font-segoe-ui font-normal text-sm leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-1 self-stretch flex-grow-0 pb-8">
            Artifex lets you start small and scale as needed. Begin with a
            roadmap then move to an MVP or full build as your project grows.
          </div>
        </div>
      </div>
      {/* <p>End-To-End Software Design and requirement Gathering</p> */}
    </div>
  );
  const Tab4 = () => (
    <div className="tabs-1">
      {themeMode === "light" ? (
        <Image
          src="/images/0044.svg"
          alt="Logo Light"
          width={400}
          height={400}
        />
      ) : (
        <Image
          src="/images/0044.svg"
          alt="Logo Dark"
          width={400}
          height={400}
        />
      )}{" "}
      <div className="flex items-start gap-3 mt-6">
        {/* Big Number */}
        <div className="text-[#1D4ED8] text-[32px] font-semibold font-segoe-ui">
          4
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-2">
          <div className="text-[24px] font-segoe-ui font-semibold text-base leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-0 self-stretch flex-grow-0">
            Test and Launch
          </div>
          <div className=" text-[12px] font-segoe-ui font-normal text-sm leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-1 self-stretch flex-grow-0 pb-8">
            We&apos;ll manage testing, deployment, and software store
            submissions or web launches, ensuring a smooth process and optimal
            performance.
          </div>
        </div>
      </div>
      {/* <p>End-To-End Software Design and requirement Gathering</p> */}
    </div>
  );
  const Tab5 = () => (
    <div className="tabs-1">
      {themeMode === "light" ? (
        <Image
          src="/images/0055.svg"
          alt="Logo Light"
          width={400}
          height={400}
        />
      ) : (
        <Image
          src="/images/0055.svg"
          alt="Logo Dark"
          width={400}
          height={400}
        />
      )}{" "}
      <div className="flex items-start gap-3 mt-6">
        {/* Big Number */}
        <div className="text-[#1D4ED8] text-[32px] font-semibold font-segoe-ui">
          5
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-2">
          <div className="text-[24px] font-segoe-ui font-semibold text-base leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-0 self-stretch flex-grow-0">
            Flexible Payment and Partnership Options
          </div>
          <div className=" text-[12px] font-segoe-ui font-normal text-sm leading-[150%] tracking-[-0.02em] text-black dark:text-white flex-none order-1 self-stretch flex-grow-0 pb-7">
            We provide flexible payment options, including subscription plans,
            one-time payments, and equity partnerships, tailored to your
            project&apos;s size and budget.
          </div>
        </div>
      </div>
      {/* <p>End-To-End Software Design and requirement Gathering</p> */}
    </div>
  );
  const Tab6 = () => (
    <div>
      <div className="tabs-6" style={{}}>
        <h2>Flexible Payment and Partnership Options</h2>
        <p style={{ textAlign: "left" }}>
          We offer flexible payment options to suit the size and budget of your
          project. Whether you start with a roadmap or build a full software,
          you can choose between subscription plans, one-time payments, or even
          equity partnerships.
        </p>
        <ul style={{ paddingTop: "1rem" }}>
          <li>
            Subscription or one-time payment: Choose the plan that best fits
            your needs.
          </li>
          <li>
            Equity partnerships available: For startups or businesses looking
            for a long-term partnership.
          </li>
        </ul>
      </div>
    </div>
  );

  // const handleClick = () => {
  //   if (!isClicked) {
  //     setIsClicked(true);
  //   } else {
  //     setIsExpanded((prev) => !prev);
  //   }
  // };

  return (
    <div className="relative px-6 pt-10 lg:px-8 bg-white dark:bg-black sec-free yesmobile">
      <h2
        className="text-black dark:text-white"
        style={{ fontSize: "1.7rem", width: "100%" }}
      >
        How it works
      </h2>
      <div
        className="md:1/8 lg:w-1/6 tabs_mobile"
      >
        {[1, 2, 3, 4, 5].map((id) => (
          <button
            key={id}
            onClick={() => setActiveTabs(id)}
            className={`text-[#1D4ED8] inter w-full text-left p-1 relative inline-block ${
              activeTabs === id ? "text-black dark:text-white" : ""
            }`}
          >
            {`${id}`}
          </button>
        ))}
      </div>
      <div className="lg:w-5/6 p-1 info_price">
        {activeTabs === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Tab1 />
          </motion.div>
        )}
        {activeTabs === 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Tab2 />
          </motion.div>
        )}
        {activeTabs === 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Tab3 />
          </motion.div>
        )}
        {activeTabs === 4 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Tab4 />

            <div className="slider-container" style={{ marginBottom: "" }}>
              {/* <Slider {...settings}>
                {slidesData.map((slide) => (
                  <div key={slide.id}>
                    {slide.id === 1 ? (
                      themeMode === "light" ? (
                        <Image
                          src="/images/flow1.svg"
                          alt="Logo Light"
                          width={120}
                          height={120}
                        />
                      ) : (
                        <Image
                          src="/images/flow2.svg"
                          alt="Logo Dark"
                          width={120}
                          height={120}
                        />
                      )
                    ) : (
                      <img
                        src={slide.imgSrc}
                        alt={`Slide ${slide.id}`}
                        style={{ width: "100%" }}
                      />
                    )}
                  </div>
                ))}
              </Slider>

              <div
                className={`navigation-circles ${
                  activeSlide !== null ? "active-arrow" : ""
                }`}
                style={
                  {
                    "--active-slide-width": `${
                      (100 / slidesData.length) * activeSlide
                    }%`,
                  } as CSSPropertiesWithCustomProps
                }
              >
                {slidesData.map((slide, index) => (
                  <div key={slide.id} className="circle-container">
                    <div
                      className={`circle ${
                        activeSlide === index ? "active" : ""
                      }`}
                    ></div>
                    <span
                      className={`text-black dark:text-white title-slide ${
                        activeSlide === index ? "visible" : "hidden"
                      }`}
                    >
                      {slide.text}
                    </span>
                  </div>
                ))}
                <div className="arrow"></div>
              </div> */}
            </div>
          </motion.div>
        )}
        {activeTabs === 5 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Tab5 />
            <div className="slider-container" style={{ marginBottom: "" }}>
              {/* <Slider {...settingsTwo}>
                {slidesDataTwo.map((slide) => (
                  <div key={slide.id}>
                    <img
                      src={slide.imgSrc}
                      alt={`Slide ${slide.id}`}
                      style={{ width: "100%" }}
                    />
                  </div>
                ))}
              </Slider>

              <div
                className={`navigation-circles-two ${
                  activeSlide !== null ? "active-arrow" : ""
                }`}
                style={
                  {
                    "--active-slide-width": `${
                      (100 / slidesData.length) * activeSlide
                    }%`,
                  } as CSSPropertiesWithCustomProps
                }
              >
                {slidesDataTwo.map((slide, index) => (
                  <div key={slide.id} className="circle-container-two">
                    <div
                      className={`circle-two ${
                        activeSlideTwo === index ? "active" : ""
                      }`}
                    ></div>
                    <span
                      className={`text-black dark:text-white title-slide ${
                        activeSlideTwo === index ? "visible" : ""
                      }`}
                    >
                      {slide.text}
                    </span>
                  </div>
                ))}
              </div> */}
            </div>
          </motion.div>
        )}
        {activeTabs === 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Tab6 />
            <div
              className="w-full lg:w-1/3  text-black dark:text-white  rounded-md shadow-lg sec-two sec-three flex flex-wrap justify-between align "
              style={{
                justifyContent: "space-around",
                alignItems: "baseline",
              }}
            >
              <div className="blocs">
                {themeMode === "light" ? (
                  <Image
                    src="/images/calendar1.svg"
                    alt="Logo Light"
                    width={120}
                    height={90}
                  />
                ) : (
                  <Image
                    src="/images/calendar.svg"
                    alt="Logo Dark"
                    width={120}
                    height={90}
                  />
                )}{" "}
                <p>Monthly subscription</p>
              </div>
              <div className="blocs">
                {themeMode === "light" ? (
                  <Image
                    src="/images/handshake icon1.svg"
                    alt="Logo Light"
                    width={120}
                    height={90}
                  />
                ) : (
                  <Image
                    src="/images/handshake icon.svg"
                    alt="Logo Dark"
                    width={120}
                    height={90}
                  />
                )}
                <p>Equity Partnership</p>
              </div>
              <div className="blocs">
                {themeMode === "light" ? (
                  <Image
                    src="/images/credit-card.svg"
                    alt="Logo Light"
                    width={120}
                    height={90}
                  />
                ) : (
                  <Image
                    src="/images/credit-card1.svg"
                    alt="Logo Dark"
                    width={120}
                    height={90}
                  />
                )}{" "}
                <p>One - time Payment</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TabsContainer;
