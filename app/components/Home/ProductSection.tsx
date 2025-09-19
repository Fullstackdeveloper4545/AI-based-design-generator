import React from "react";
import useThemeStore from "../../store/themeStore";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

const ProductSection: React.FC = () => {
  const themeMode = useThemeStore((state) => state.themeMode);

  const softwareBlocks = [
    {
      img: "/images/statistics graphs and finance charts.png",
      title: "Financial Services",
      description:
        "We make it fast, easy, and cost-effective to create financial software. No tech skills required, no outrageous costs, and quick development.",
    },
    {
      img: "/images/bonus card in loyalty program.png",
      title: "Retail",
      description:
        "Simplify inventory management, generate staff schedules, increase sales, manage appointments, build your brand, and more.",
    },
    {
      img: "/images/education.png",
      title: "Education",
      description:
        "Boost student engagement with gamification, personalization, and seamless integrations with leading online course providers for low cost.",
    },
    {
      img: "/images/Health technology and digital health solutions.png",
      title: "Healthcare",
      description:
        "Enhance patient experiences with cloud-based registration, appointment reminders, and user-friendly prescription dashboards.",
    },
  ];

  return (
    <div
      className={`relative px-6 pt-4 lg:px-8 ${
        themeMode === "light" ? "bg-white" : "bg-black"
      } sec-three`}
      style={{ paddingTop: "20px" }}
    >
      {/* Mobile Section with Swiper Slider */}
      <div className="mx-auto max-w-7xl py-4 sm:py-8 text-center mobile-block text-black dark:text-white">
        <div
          className="text-xl font-bold mb-4"
          style={{ textAlign: "center", width: "100%" }}
        >
          What type of softwares can you develop with JunziTech Solutions?
        </div>
        <div
          className="text-base mb-8"
          style={{ textAlign: "center", width: "100%" }}
        >
          You can develop a wide range of fully customizable, feature-rich
          softwares with JunziTech Solutions. Here are some of the most popular
          softwares you can develop with us.
        </div>

        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Pagination, Navigation]}
          className="mySwiper"
          style={{ width: "100%" }}
        >
          {softwareBlocks.map((block, index) => (
            <SwiperSlide key={index}>
              <div
                className="flex flex-col items-center text-center rounded-lg shadow-md p-4"
                style={{
                  width: "100%",
                  maxWidth: "300px",
                  height: "400px",
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  backgroundColor: "#1D4ED8",
                }}
              >
                <img
                  src={block.img}
                  alt={block.title}
                  className="w-full h-auto rounded-lg mb-4"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "200px",
                  }}
                />
                <h3
                  className="text-lg font-semibold text-white"
                  style={{ textAlign: "center", width: "100%" }}
                >
                  {block.title}
                </h3>
                <p
                  className="text-sm text-gray-200 mt-2"
                  style={{ textAlign: "center", width: "100%" }}
                >
                  {block.description}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop Section */}
      <div className="mx-auto max-w-7xl py-4 sm:py-38 text-center nomobile">
        <h2
          className="text-2xl font-bold text-black dark:text-white mb-4"
          style={{ textAlign: "center", width: "100%" }}
        >
          What type of softwares can you develop with JunziTech Solutions?
        </h2>

        <p
          className="text-base text-black dark:text-white leading-relaxed mb-4"
          style={{ textAlign: "center", width: "100%" }}
        >
          You can develop a wide range of fully customizable, feature-rich
          softwares with JunziTech Solutions. Here are some of the most popular
          softwares you can develop with us.
        </p>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-3"
          style={{ justifyContent: "center", margin: "0 auto", width: "100%" }}
        >
          {softwareBlocks.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center bg-white dark:bg-gray-700 rounded-lg shadow-md p-4"
              style={{
                width: "100%",
                maxWidth: "300px",
                height: "450px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start", // Align items to the top
                position: "relative", // Ensure the container is positioned relative
              }}
            >
              {/* Image at the Top */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full rounded-lg "
                style={{
                  maxWidth: "100%",
                  maxHeight: "200px",
                  marginTop: "15px",
                }}
              />
              {/* Fixed Position Title Text */}
              <div
                className="font-semibold text-black dark:text-white"
                style={{
                  fontSize: "18px",
                  textAlign: "center",
                  width: "100%",
                  marginTop: "16px",
                }}
              >
                {item.title}
              </div>
              <div
                className="text-gray-700 dark:text-gray-300"
                style={{
                  fontSize: "18px",
                  textAlign: "center",
                  width: "100%",
                  marginTop: "16px",
                }}
              >
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductSection;
