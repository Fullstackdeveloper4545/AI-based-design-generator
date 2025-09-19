import React, { useEffect, useState } from "react";

const ClientsSection: React.FC = () => {
  const [screenFactor, setScreenFactor] = useState(50);
  const [isMobile, setIsMobile] = useState(false);

  const reviews = [
    {
      image: "/AstroAI.png",
      size: { width: 80, height: 60 },
      title: "AstroAI",
      content:
        '"Artifex created and fully functional astrology app for Telegram at a remarkably affordable cost. Their attention to detail, commitment to quality, and excellent communication made the entire process seamless and enjoyable."',
      author: "Kislicin Ian Vyacheslavovich",
      position: "Business Student",
    },
    {
      image: "/fitnest.png",
      size: { width: 160, height: 120 },
      title: "Fitnest",
      content:
        '"As a startup, partnering with JunziTech Solutions was a game-changer for building our Fitness CRM. Their streamlined onboarding process and complimentary design services helped us get our product to clients with minimal resources."',
      author: "Nestor Limas",
      position: "Founder of Fitnest",
    },
    {
      image: "/life time natty.png",
      size: { width: 180, height: 130 },
      title: "LifeTimeNatty",
      content:
        '"JunziTech Solutions is more than just a development service—they are a dependable partner dedicated to their clients’ success. Their expertise, adaptability, and professionalism set them apart as a development team you can trust."',
      author: "Eljan Naritsky",
      position: "Program Manager",
    },
    {
      image: "/boston e bikes.svg",
      size: { width: 170, height: 140 },
      title: "Frameworks",
      content:
        '"JunziTech Solutions delivered a dynamic and robust website framework that surpassed our expectations. Their affordability, exceptional quality, and strong communication skills made it clear we were collaborating with a true partner, not just a service provider."',
      author: "Boris",
      position: "Head of Engineering",
    },
    {
      image: "/PhoniAI.png",
      size: { width: 100, height: 60 },
      title: "PhoniAI",
      content:
        '"Their team provided a wireframe design at an unbeatable price. They demonstrated exceptional technical expertise, unparalleled quality, and outstanding communication every step of the way."',
      author: "Michael",
      position: "Entrepreneur",
    },
    {
      image: "/PTB.jpg",
      size: { width: 80, height: 60 },
      title: "PTB",
      content:
        '"Working with JunziTech Solutions was transformative. Their expertise in AI and machine learning delivered a cutting-edge solution that exceeded expectations. Their professionalism and innovation are unmatched."',
      author: "Xavier Bombaro",
      position: "ProTaxBot Founder",
    },
  ];

  const ITEMS_PER_VIEW = 5;
  const DUPLICATION_FACTOR = 10; // Number of times to duplicate the items

  useEffect(() => {
    const updateScreenFactor = () => {
      if (window.innerWidth >= 1280) {
        setScreenFactor(50); // xl
        setIsMobile(false);
      } else if (window.innerWidth >= 1024) {
        setScreenFactor(50); // lg
        setIsMobile(false);
      } else if (window.innerWidth >= 768) {
        setScreenFactor(60); // md
        setIsMobile(false);
      } else {
        setScreenFactor(150); // sm
        setIsMobile(true);
      }
    };

    updateScreenFactor();
    window.addEventListener("resize", updateScreenFactor);
    return () => window.removeEventListener("resize", updateScreenFactor);
  }, []);

  return (
    <section
      className="flex gap-16 flex-col items-center justify-between px-4 py-10 bg-center bg-contain bg-no-repeat bg-white dark:bg-black pt-20"
      style={{
        backgroundPosition: "left center",
      }}
    >
      <div className="pl-4 text-black dark:text-white">
        <h1 className="text-3xl">
          Not just a service, a partner. <br />
          What do our customers love about us?
        </h1>
        <p>10 Successful projects within 6 months of operation</p>
      </div>

      {/* Carousel Container */}
      <div
        className="w-full overflow-hidden relative"
        style={{ height: "28rem" }}
      >
        {/* Cards */}
        <div
          className="absolute flex min-w-[200%] justify-around animate-slide-to-left hover:pause"
          style={{
            width: `calc(${reviews.length * DUPLICATION_FACTOR} * ${
              screenFactor / ITEMS_PER_VIEW
            }%)`,
          }}
        >
          {Array.from({ length: DUPLICATION_FACTOR }).flatMap(() =>
            reviews.map((item, index) => (
              <div
                key={item.title}
                className={`flex-shrink-0 px-6 py-8 flex flex-col bg-white dark:bg-gray-700 rounded-[30px] h-[24rem] w-[20rem] text-m text-left drop-shadow-md mx-4 justify-between ${
                  isMobile ? "mobile-card" : ""
                }`}
                style={{ flex: "0 0 auto" }}
              >
                <div>
                  <img
                    src={item.image}
                    alt={item.title}
                    width={item.size.width}
                    height={item.size.height}
                  />
                  <p
                    className={`mt-4 text-black dark:text-white ${
                      isMobile ? "mobile-text" : ""
                    }`}
                  >
                    {item.content}
                  </p>
                </div>
                <div className="mt-auto">
                  <p
                    className={`font-medium text-black dark:text-white ${
                      isMobile ? "mobile-text" : ""
                    }`}
                  >
                    {item.author}
                  </p>
                  <p
                    className={`text-black dark:text-white ${
                      isMobile ? "mobile-text" : ""
                    }`}
                  >
                    {item.position}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
