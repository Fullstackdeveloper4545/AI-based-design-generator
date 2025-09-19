"use client";
import { useRouter } from "next/navigation";
import React from "react";

interface HomeSectionProps {
  openRandomForm: () => void;
  modalVisible: boolean;
  closeForm: () => void;
  showCloseButton: boolean;
}

const HomeSection: React.FC<HomeSectionProps> = ({
  openRandomForm,
  modalVisible,
  closeForm,
  showCloseButton,
}) => {
  const router = useRouter();

  const toWorkSpace = () => {
    router.push("/workspace");
  };

  return (
    <div
      className="grad relative px-6 pt-4  lg:px-8 bg-white dark:bg-black"
      style={{ paddingBottom: "22rem" }}
    >
      <div
        className="mx-auto max-w-5xl py-4 sm:py-38 lg:py-48"
        style={{ paddingBottom: "0rem", marginTop: "10vh" }}
      >
        <div className="ob_blic yesmobile">
          <div className="blic"></div>
          <img src="/images/Group 208.png" alt="" className="blic-img" />
        </div>
        <div className="indx">
          <h1 className="text-balance text-4xl font-thin tracking-tight text-black dark:text-white sm:text-6xl md:text-center sm:text-left mb-5">
          <span className="text-blue-700">You</span> Design <br /> We <span className="text-blue-700">Build</span>
            
          </h1>
          <p className="text-lg leading-8 text-black dark:text-white mobil-text-title md:text-center sm:text-left mb-24">
          Design your own app with our tools, and let us handle the rest – from concept to launch.         </p>
          <div className="py-4 sm:py-38 ">
            <div className="flex items-center justify-center gap-x-6 bg-white dark:bg-black text-center text-white">
              {/* <button onClick={openRandomForm} className="button-art sm:mt-12"> */}
              <button
                onClick={toWorkSpace}
                className="shimmer1 button-art sm:mt-12"
              >
                <img
                  alt="Artifex"
                  src="/images/Mask group (2).png"
                  className="h-8 w-auto bart"
                />
                <span>Get Started</span>
              </button>
            </div>

            {/* Форма 1*/}
            <div style={{ marginTop: "2rem" }} className="text-center">
              {/* <button
                onClick={openRandomForm}
                className="rounded-full bg-opacity-50 bg-gray-500 px-3.5 py-2.5 text-sm font-normal text-black dark:text-white shadow-sm hover:bg-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Custom Intake Form
              </button> */}
              <div style={{ position: "relative", height: "auto" }}>
                {modalVisible && (
                  <div className="modal-overlay">
                    <div className="modal-content">
                      <div
                        id="typeform-embed"
                        style={{ height: "100%", width: "100%" }}
                      ></div>
                      {showCloseButton && (
                        <button
                          className={`close-button ${
                            modalVisible ? "active" : ""
                          }`}
                          onClick={closeForm}
                        >
                          <img src="/images/close.png" alt="" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              
              <p className="text-blue-700 text-sm font-normal leading-1 text-center" style={{ marginTop: "0.1rem" }}>
  en AI - Powered Design & Development
</p>



            </div>
          </div>
        </div>
      </div>
      <div className="desc-title">
        <span className="dt-1">release </span>{" "}
        <span className="dt-2">&lt;coding&gt;</span>{" "}
        <span className="dt-3">Inovate</span>{" "}
        <span className="dt-4">&lt;coding&gt;</span>
        <span className="dt-5"> Inovate</span>
      </div>
    </div>
  );
};

export default HomeSection;
