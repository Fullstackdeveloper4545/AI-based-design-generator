import React, { useState } from "react";
import Slider from "react-slick";
import { Link } from "react-scroll";
import { Dialog, DialogPanel, PopoverGroup } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import NextLink from "next/link";
import { useUserStore } from "../../store/userStore";
import DarkModeSwitcher from "../buttons/DarkModeSwitcher";
import Image from "next/image";
import useThemeStore from "../../store/themeStore";

interface CSSPropertiesWithCustomProps extends React.CSSProperties {
  "--active-slide-width"?: string;
}

type FormData = {
  input1: string;
  input2: string;
  selectedOptions: string[];
};

interface HowItWorksProps {
  openRandomForm: () => void;
}

const slidesData = [
  { id: 1, imgSrc: "", text: "Roadmap" },
  { id: 2, imgSrc: "images/interface message box.svg", text: "Prototype" },
  {
    id: 3,
    imgSrc: "/images/Website design, web page layout.svg",
    text: "MVP",
  },
  { id: 4, imgSrc: "/images/Design system.svg", text: "Full build" },
];
const slidesDataTwo = [
  { id: 1, imgSrc: "/images/img-slide-2.svg", text: "Performance testing" },
  { id: 2, imgSrc: "/images/img-slide-2-1.svg", text: "Security check" },
  { id: 3, imgSrc: "/images/img-slide-2-2.svg", text: "Launch" },
];

const HowItWorks: React.FC<HowItWorksProps> = ({ openRandomForm }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSlideTwo, setActiveSlideTwo] = useState(0);
  const [isClicked, setIsClicked] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    input1: "",
    input2: "",
    selectedOptions: [],
  });

  const themeMode = useThemeStore((state) => state.themeMode);

  const handleClick = () => {
    if (!isClicked) {
      setIsClicked(true);
    } else {
      setIsExpanded((prev) => !prev);
    }
  };

  const handleOptionClick = (color: string) => {
    const newSelectedOptions = formData.selectedOptions.includes(color)
      ? formData.selectedOptions.filter((o) => o !== color)
      : [...formData.selectedOptions, color];

    setFormData({ ...formData, selectedOptions: newSelectedOptions });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    console.log("Form data:", formData);
  };

  // Slider settings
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

  const colors = [
    "#DC7650",
    "#ACD0B4",
    "#5C89CA",
    "#424597",
    "#BE516C",
    "#5F409C",
  ];

  return (
    <div
      className="relative  px-6 pt-4 lg:px-8 bg-white dark:bg-black sec-free nomobile"
      style={{ paddingTop: "10%" }}
    >
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mt-6">
        How it works
      </h2>

      <div className=" mx-auto p-4 bg-white dark:bg-black ">
        {/* One */}
        <div
          className="flex flex-col lg:flex-row justify-center space-y-0"
          style={{ marginBottom: "0rem" }}
        >
          <div className="w-full lg:w-1/3  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three">
            {themeMode === "light" ? (
              <Image
                src="/images/01.svg"
                alt="Logo Light"
                width={700}
                height={700}
              />
            ) : (
              <Image
                src="/images/001.svg"
                alt="Logo Dark"
                width={700}
                height={700}
              />
            )}{" "}
          </div>
          <div className="w-full lg:w-1/6  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three align">
            <span className="number">1</span>
          </div>
          <div
            className="w-full lg:w-1/3  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-two sec-three"
            style={{ margin: "auto 0" }}
          >
            <h4 className="text-xl font-semibold text-black dark:text-white mb-2">
              Pick the Template That Matches Your Idea
            </h4>
            <p className="text-base text-black dark:text-white mb-1">
              Choose a template that aligns with your vision to simplify
              development and bring your app idea to life faster.
            </p>
          </div>
        </div>
        {/* Two */}
        <div
          className="flex flex-col lg:flex-row justify-center space-y-0"
          style={{ marginBottom: "2rem" }}
        >
          <div
            className="w-full lg:w-1/3  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three"
            style={{ margin: "auto 0" }}
          >
            <h4>Modify Your App Flow To Match Your Idea</h4>
            <p>
              Select the screens that best fit your idea and drag them into the
              frame to structure your app.{" "}
            </p>
          </div>
          <div className="w-full lg:w-1/6  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three align">
            <span className="number">2</span>
          </div>
          <div
            className="w-full lg:w-1/3 text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-two sec-three"
            style={{ opacity: 0.9, minHeight: "350px" }}
          >
            {currentStep === 0 && (
              <div
                className={`fade-enter ${
                  currentStep === 0 ? "fade-enter-active" : ""
                }`}
              >
                <div>
                  <div
                    className=" items-center justify-center gap-x-6"
                    style={{ height: "400px" }}
                  >
                    <p style={{ textAlign: "center", fontSize: "1.4rem" }}>
                      Use Artfex To Design Your Ultimate App!
                    </p>
                    {themeMode === "light" ? (
                      <Image
                        src="/images/02.svg"
                        alt="Logo Light"
                        width={300}
                        height={300}
                      />
                    ) : (
                      <Image
                        src="/images/002.svg"
                        alt="Logo Dark"
                        width={300}
                        height={300}
                      />
                    )}{" "}
                    <button
                      // onClick={openRandomForm}
                      className="bg-blue-400 text-black dark:text-white py-2 px-4 rounded-lg hover:bg-blue-600"
                      style={{ margin: "auto", display: "block" }}
                    >
                      Start
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div
              className={`fade-enter ${
                currentStep === 1 ? "fade-enter-active" : ""
              }`}
            >
              {currentStep === 1 && (
                <div>
                  <p style={{ fontSize: "1.4rem" }}>Project name</p>
                  <input
                    type="text"
                    name="input1"
                    placeholder="Type here"
                    value={formData.input1}
                    onChange={handleChange}
                    className="border border-gray-700 p-2 w-full mb-2 rounded-full bg-gray-700

                   focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  />
                  <div className="form-slide">
                    <button
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="bg-gray-700 text-black dark:text-white py-2 px-4 rounded"
                    >
                      next
                    </button>
                    <img
                      src="/images/form-img2.png"
                      alt=""
                      style={{ float: "right", paddingTop: "30px" }}
                    />
                  </div>
                </div>
              )}
            </div>
            <div
              className={`fade-enter ${
                currentStep === 2 ? "fade-enter-active" : ""
              }`}
            >
              {currentStep === 2 && (
                <div>
                  <p style={{ fontSize: "1.4rem" }}>
                    What is your target audience?
                  </p>
                  <input
                    type="text"
                    name="input2"
                    placeholder="Type here"
                    value={formData.input2}
                    onChange={handleChange}
                    className="border border-gray-700 p-2 w-full mb-2 rounded-full bg-gray-700

                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  />
                  <div className="form-slide">
                    <button
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="bg-gray-700 text-black dark:text-white py-2 px-4 rounded"
                    >
                      next
                    </button>
                    <img
                      src="/images/form-img3.png"
                      alt=""
                      style={{ float: "right", paddingTop: "30px" }}
                    />
                  </div>
                </div>
              )}
            </div>
            <div
              className={`fade-enter ${
                currentStep === 3 ? "fade-enter-active" : ""
              }`}
            >
              {currentStep === 3 && (
                <div>
                  <p style={{ fontSize: "1.4rem" }}>
                    Core features of your project are:
                  </p>

                  <div className="flex flex-wrap mb-4">
                    {[
                      "Easy to use",
                      "Location",
                      "Fast development",
                      "Price",
                      "Other",
                    ].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionClick(option)}
                        className={`border border-gray-700 py-2 px-4 rounded-full
                     ${
                       formData.selectedOptions.includes(option)
                         ? "bg-blue-500 text-black dark:text-white"
                         : "bg-gray-700 text-black dark:text-white"
                     }
                     m-1 transition duration-200 ease-in-out`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <div className="form-slide">
                    <button
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="bg-gray-700 text-black dark:text-white py-2 px-4 rounded"
                    >
                      next
                    </button>

                    <img
                      src="/images/form-img4.png"
                      alt=""
                      style={{ float: "right", paddingTop: "30px" }}
                    />
                  </div>
                </div>
              )}
            </div>
            <div
              className={`fade-enter ${
                currentStep === 4 ? "fade-enter-active" : ""
              }`}
            >
              {currentStep === 4 && (
                <div>
                  <p style={{ fontSize: "1.4rem" }}>Let`s make it colorfull:</p>
                  <span>Choose up 3 colors</span>

                  <div className="flex flex-wrap mb-4">
                    {colors.map((color) => (
                      <div
                        key={color}
                        onClick={() => handleOptionClick(color)}
                        className={`w-10 h-10 m-1 cursor-pointer  transition duration-200 ease-in-out
                       ${
                         formData.selectedOptions.includes(color)
                           ? "border-4 border-blue-500"
                           : "border border-gray-700"
                       }`}
                        style={{
                          backgroundColor: color,
                          width: "58px",
                          height: "58px",
                          display: "inline-block",
                        }}
                      />
                    ))}
                  </div>

                  <div className="form-slide">
                    <button
                      onClick={() => {
                        handleSubmit();
                        setCurrentStep(currentStep + 1);
                      }}
                      className="bg-gray-700 text-black dark:text-white py-2 px-4 rounded"
                    >
                      next
                    </button>

                    <img
                      src="/images/form-img5.png"
                      alt=""
                      style={{ float: "right", paddingTop: "30px" }}
                    />
                  </div>
                </div>
              )}
            </div>
            <div
              className={`fade-enter ${
                currentStep === 5 ? "fade-enter-active" : ""
              }`}
            >
              {currentStep === 5 && (
                <div>
                  <p
                    style={{
                      fontSize: "1.4rem",
                      textAlign: "center",
                      padding: "0px",
                    }}
                  >
                    You re gorgeous!
                  </p>
                  <p
                    style={{
                      fontSize: "1.4rem",
                      textAlign: "center",
                      padding: "0px",
                    }}
                  >
                    Now, make it real
                  </p>

                  <img
                    src="/images/form-img6.png"
                    alt=""
                    style={{
                      paddingTop: "30px",
                      paddingBottom: "30px",
                      margin: "auto",
                    }}
                  />
                  <div style={{ width: "100%", textAlign: "center" }}>
                    <a
                      href="#"
                      className="
                   border-blue-800  border-r-4 border-l-4 border-t-2 border-b-2

                   rounded-full  bg-blue-500 px-3.5 py-2.5 text-sm font-normal text-black dark:text-white dark:shadow-sm hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                      style={{ marginTop: "1.2rem" }}
                    >
                      JunziArtifex
                    </a>
                    <a
                      href="#"
                      className="text-sm font-normal leading-6 text-blue-400 hover:text-blue-500"
                      style={{ marginTop: "1.2rem", display: "block" }}
                    >
                      Gen AI - powered design & development
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Three */}
        <div
          className="flex flex-col lg:flex-row justify-center space-y-0"
          style={{ marginBottom: "3rem" }}
        >
          <div className="w-full lg:w-1/3 text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three">
            <h4>From Roadmap to Full Build</h4>
            <p>
              Artifex lets you start small and scale as needed. Begin with a
              roadmap or prototype, then move to an MVP or full build as your
              project grows.
            </p>
            <div className="checkmark-points">
              <div className="checkmark-point">
                <span className="checkmark-icon">✔</span>
                <span className="checkmark-text">
                  <strong>Roadmap & Prototype:</strong> Visualize your
                  software&apos;s design and user experience.
                </span>
              </div>
              <div className="checkmark-point">
                <span className="checkmark-icon">✔</span>
                <span className="checkmark-text">
                  <strong>MVP:</strong> Build a testable, functional version.
                </span>
              </div>
              <div className="checkmark-point">
                <span className="checkmark-icon">✔</span>
                <span className="checkmark-text">
                  <strong>Full Build:</strong> Create a production-ready
                  software for launch.
                </span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/6 text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three align">
            <span className="number">3</span>
          </div>
          <div className="w-full lg:w-1/3 text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-two sec-three">
            <div className="slider-container">
              <Slider {...settings}>
                {slidesData.map((slide) => (
                  <div key={slide.id}>
                    {slide.id === 1 ? (
                      themeMode === "light" ? (
                        <Image
                          src="/images/flow1.svg"
                          alt="Logo Light"
                          width={600}
                          height={400}
                          style={{
                            width: "100%",
                            height: "auto",
                            maxWidth: "400px",
                          }}
                        />
                      ) : (
                        <Image
                          src="/images/flow1.svg"
                          alt="Logo Dark"
                          width={600}
                          height={400}
                          style={{
                            width: "100%",
                            height: "auto",
                            maxWidth: "400px",
                          }}
                        />
                      )
                    ) : (
                      <img
                        src={slide.imgSrc}
                        alt={`Slide ${slide.id}`}
                        style={{
                          width: "100%",
                          height: "auto",
                          maxWidth: "400px",
                        }} // Adjusted for larger image
                      />
                    )}
                  </div>
                ))}
              </Slider>

              {/* Custom Navigation Circles */}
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
                      className={`title-slide ${
                        activeSlide === index ? "visible" : ""
                      }`}
                    >
                      {slide.text}
                    </span>
                  </div>
                ))}

                <div className="arrow"></div>
              </div>
            </div>
          </div>
          <style>
            {`
      .checkmark-points {
        margin-top: 1rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .checkmark-point {
        display: flex;
        align-items: center;
      }

      .checkmark-icon {
        color: #007BFF;
        font-size: 1.5rem;
        margin-right: 0.8rem;
      }

      .checkmark-text {
        font-size: 1rem;
      }
    `}
          </style>
        </div>
        {/* Four */}
        <div
          className="flex flex-col lg:flex-row justify-center space-y-0"
          style={{ marginBottom: "0rem" }}
        >
          <div
            className="w-full lg:w-1/3 text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three"
            style={{ margin: "auto 0" }}
          >
            <div className="slider-container">
              <Slider {...settingsTwo}>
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

              {/* Custom Navigation Circles */}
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
                      className={`title-slide ${
                        activeSlideTwo === index ? "visible" : ""
                      }`}
                    >
                      {slide.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/6  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three align">
            <span className="number">4</span>
          </div>
          <div className="w-full lg:w-1/3  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-two sec-three">
            <h4>Test and Launch</h4>
            <p>
              Once your software is ready, Artifex handles testing and
              deployment to ensure everything runs smoothly. We take care of
              software store submissions or web launches for you, ensuring
              optimal performance.
            </p>
            <div className="checkmark-points">
              <div className="checkmark-point">
                <span className="checkmark-icon">✔</span>
                <span className="checkmark-text">
                  <strong>Automated testing:</strong> Functional and performance
                  tests.
                </span>
              </div>
              <div className="checkmark-point">
                <span className="checkmark-icon">✔</span>
                <span className="checkmark-text">
                  <strong>Seamless deployment:</strong> Full handling of
                  software store submissions and web launches.
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="flex flex-col lg:flex-row justify-center space-y-0"
          style={{ marginBottom: "8rem" }}
        >
          <div className="w-full lg:w-1/3  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three">
            <h4>Flexible Payment and Partnership Options</h4>
            <p>
              We offer flexible payment options to suit the size and budget of
              your project. Whether you start with a roadmap or build a full
              software, you can choose between subscription plans, one-time
              payments, or even equity partnerships.
            </p>
            <div className="checkmark-points">
              <div className="checkmark-point">
                <span className="checkmark-icon">✔</span>
                <span className="checkmark-text">
                  <strong>Subscription or one-time payment:</strong> Choose the
                  plan that best fits your needs.
                </span>
              </div>
              <div className="checkmark-point">
                <span className="checkmark-icon">✔</span>
                <span className="checkmark-text">
                  <strong>Equity partnerships available:</strong> For startups
                  or businesses looking for a long-term partnership.
                </span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/6  text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-three align">
            <span className="number">5</span>
          </div>
          <div
            className="w-full lg:w-1/3  text-black dark:text-white  rounded-md dark:shadow-lg sec-two sec-three flex flex-wrap justify-between align "
            style={{
              justifyContent: "space-around",
              alignItems: "baseline",
            }}
          >
            <div className="blocs text-black dark:text-white">
              {themeMode === "light" ? (
                <Image
                  src="/images/calendar1.svg"
                  alt="Logo Light"
                  width={120}
                  height={120}
                />
              ) : (
                <Image
                  src="/images/calendar.svg"
                  alt="Logo Dark"
                  width={120}
                  height={120}
                />
              )}{" "}
              <p>Monthly subscription</p>
            </div>
            <div className="blocs text-black dark:text-white">
              {themeMode === "light" ? (
                <Image
                  src="/images/handshake icon1.svg"
                  alt="Logo Light"
                  width={120}
                  height={120}
                />
              ) : (
                <Image
                  src="/images/handshake icon.svg"
                  alt="Logo Dark"
                  width={120}
                  height={120}
                />
              )}{" "}
              <p>Equity Partnership</p>
            </div>
            <div className="blocs text-black dark:text-white">
              {themeMode === "light" ? (
                <Image
                  src="/images/credit-card.svg"
                  alt="Logo Light"
                  width={120}
                  height={120}
                />
              ) : (
                <Image
                  src="/images/credit-card1.svg"
                  alt="Logo Dark"
                  width={120}
                  height={120}
                />
              )}{" "}
              <p>One - time Payment</p>
            </div>
          </div>
        </div>
        <style>
          {`
    .checkmark-points {
      margin-top: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .checkmark-point {
      display: flex;
      align-items: center;
    }

    .checkmark-icon {
      color: #007BFF;
      font-size: 1.5rem;
      margin-right: 0.8rem;
    }

    .checkmark-text {
      font-size: 1rem;
    }
  `}
        </style>
      </div>
    </div>
  );
};

export default HowItWorks;
