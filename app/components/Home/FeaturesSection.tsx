import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import StorylaneEmbed from "../StorylaneEmbed ";

// Define the props interface for the component
interface FeaturesSectionProps {
  openRandomForm: () => void;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  openRandomForm,
}) => {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false); // State to track if the viewport is mobile-sized

  // Function to navigate to the workspace
  const toWorkSpace = () => {
    router.push("/workspace");
  };

  // Effect to detect if the viewport is mobile-sized
  useEffect(() => {
    const checkViewportSize = () => {
      // Set isMobile state based on viewport width
      const isMobileViewport = window.innerWidth < 768; // Adjust the breakpoint as needed
      setIsMobile(isMobileViewport);
    };

    // Run the check on component mount
    checkViewportSize();

    // Re-check on window resize
    window.addEventListener("resize", checkViewportSize);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("resize", checkViewportSize);
    };
  }, []);

  return (
    <div className="relative px-6 pt-4 lg:px-8 bg-white dark:bg-black">
      <div className="flex items-center">
        {/* Main content container */}
        <div className="flex-1 container p-4 bg-white dark:bg-black">
          <div className="flex flex-col md:flex-row justify-between space-y-4 md:space-y-0">
            {/* Left Section */}
            <div
              className="text-black dark:text-white p-4 rounded-md dark:shadow-lg sec-two mb-4"
              style={{ opacity: ".9" }}
            >
              <h3 className="uppercase text-black dark:text-white text-xl font-bold leading-normal">
                The new standard in
              </h3>

              <p className="text-black dark:text-white text-2xl font-light leading-relaxed mt-1 mb-5">
                Affordable App Development
              </p>

              <div>
                <div className="desc" style={{ paddingTop: "0" }}>
                  <p className="text-black dark:text-white text-lg font-normal leading-tight">
                    Artifex makes app development easy and affordable—design
                    with our drag-and-drop tools, submit your request, and we’ll
                    build your app on a budget.
                  </p>

                  <h4 className="mt-4 font-semibold text-black dark:text-white">
                    Why choose Artifex?
                  </h4>
                  <div className="space-y-4 text-black dark:text-white text-lg font-normal leading-relaxed">
                    <div className="border-l-4 border-indigo-600 pl-4">
                      <strong>Affordable Solutions:</strong> Get your app built
                      at a fraction of the cost compared to traditional
                      development services.
                    </div>
                    <div className="border-l-4 border-indigo-600 pl-4">
                      <strong>Effortless Design:</strong> Use our easy
                      drag-and-drop tools to visualize your app without any
                      technical skills.
                    </div>
                    <div className="border-l-4 border-indigo-600 pl-4">
                      <strong>Flexible Payments:</strong> Choose from equity,
                      subscriptions, or pay-as-you-go options—tailored to your
                      budget and growth.
                    </div>
                  </div>

                  <h5 className="mcent mt-4 font-bold text-indigo-600">
                    Affordable. Accessible. Reliable.
                  </h5>
                </div>
                {/* Button to navigate to the workspace */}
                <button
                  onClick={toWorkSpace}
                  className="shimmer mbutt rounded-full bg-opacity-50 bg-gray-900 px-3.5 py-2.5 text-sm font-normal text-white dark:text-white dark:shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 border border-purple-500 border-opacity-60"
                >
                  Kickstart Your Project
                </button>
              </div>
            </div>

            {/* Commented-out section for reference */}
            {/* <div className="w-full md:w-1/2 text-black dark:text-white p-4 rounded-md dark:shadow-lg nomobile">
              <div style={{ position: "relative" }}>
                <img
                  src="/images/click.png"
                  alt="AI-Generated Templates"
                  style={{ display: "none" }}
                  className="click"
                />
                <div
                  className="flex space-x-4 mb-4 wrap"
                  style={{ display: "none" }}
                ></div>
              </div>
              <div className="yesmobile text-left pd">
                <p className="text-lg font-normal text-black dark:text-white">
                  Turn your idea into an app easily. With Artifex, you can
                  design, customize, and launch without any hassle.
                </p>
                <h4 className="font-semibold text-black dark:text-white mt-4">
                  How it works:
                </h4>
                <div className="space-y-4 text-black dark:text-white text-lg font-normal">
                  <div className="border-l-4 border-indigo-600 pl-4">
                    <strong>Design:</strong> Use our AI tools to quickly create
                    app wireframes.
                  </div>
                  <div className="border-l-4 border-indigo-600 pl-4">
                    <strong>Build:</strong> Work with our team to finalize and
                    build your app.
                  </div>
                  <div className="border-l-4 border-indigo-600 pl-4">
                    <strong>Launch:</strong> Get full support to launch your app
                    smoothly.
                  </div>
                </div>
                <h5 className="mt-4 font-bold text-indigo-600">
                  Start now with confidence.
                </h5>
              </div>
              <button
                onClick={toWorkSpace}
                className="shimmer yesmobile rounded-full bg-opacity-50 bg-gray-900 px-3.5 py-2.5 text-sm font-normal text-white dark:text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 border border-purple-500 border-opacity-60"
              >
                Kickstart Your Project
              </button>
            </div> */}
          </div>
        </div>

        {/* Conditionally render StorylaneEmbed only if not on mobile */}
        {!isMobile && <StorylaneEmbed />}
      </div>
    </div>
  );
};

export default FeaturesSection;
