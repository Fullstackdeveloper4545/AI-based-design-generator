"use client";

import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";

import Sidebar from "../../components/workspace/Sidebar";
import Templates from "../../components/Templates/Templates";

import withProtectedRoute from "@/app/lib/withProtectedRoute";
import Image from "next/image";
import Link from "next/link";
import { useAlertStore } from "@/app/store/submissionAlertStore";
import dynamic from "next/dynamic";

const StorylaneEmbed = dynamic(
  () => import("../../components/buttons/StorylaneButton"),
  {
    ssr: false, // Ensure no server-side rendering
  }
);

function Workspace() {
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const { showAlert, setShowAlert } = useAlertStore();
  const [showStorylane, setShowStorylane] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 600);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  useEffect(() => {
    if (showAlert) {
      const timer = setTimeout(() => {
        setShowAlert(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [showAlert, setShowAlert]);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.storylane.io/js/v2/storylane.js";
    script.async = true;
    document.body.appendChild(script);

    if (typeof window !== "undefined") {
      const hasSeenStorylane = localStorage.getItem("hasSeenStorylane");
      if (!hasSeenStorylane) {
        setShowStorylane(true);
        localStorage.setItem("hasSeenStorylane", "true");
      }
    }

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (showStorylane) {
    //@ts-expect-error - for deploy
    if (window.Storylane) {
      //@ts-expect-error - for deploy
      window.Storylane.Play({
        type: "popup",
        demo_type: "image",
        width: 2560,
        height: 1289.0566037735848,
        scale: "0.95",
        demo_url: "https://app.storylane.io/demo/vxph3eqt0znj?embed=popup",
        padding_bottom: "calc(50.35% + 25px)",
      });
    } else {
      console.error("Storylane script not loaded yet.");
    }
  }

  if (isSmallScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#1A1A1A] bg-opacity-75 z-50">
        <div className="bg-white p-6 rounded-lg shadow-lg text-center text-black mx-4">
          <Image
            src="/images/logo AIX.png"
            alt="Junzi Logo"
            width={100}
            height={100}
            className="mx-auto mb-2"
          />
          <p className="text-lg font-semibold">
            For a better experience, please open the builder on a bigger screen.
          </p>
          <Link href="/">
            <p className="bg-gray-800 w-[90px] text-white mt-8 mx-auto py-3">
              Back
            </p>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
      className="flex h-screen relative"
    >
      <Sidebar />
      <div className="flex flex-1 bg-[#1A1A1A] flex-col justify-center items-center overflow-y-auto p-5">
        <div className="w-full max-w-[100%] flex flex-col justify-center items-center">
          <div className="w-full flex justify-between items-center mb-2">
            <div className="flex flex-col">
              <div className="flex justify-start items-center mb-2 pl-32">
                <svg
                  width="64"
                  height="32"
                  viewBox="0 0 64 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-3"
                >
                  <path
                    d="M47.979 17.295C47.979 19.0089 47.9858 20.7228 47.979 22.4367C47.9519 26.5553 46.1097 29.0577 41.9633 30.55C37.4157 32.1922 32.6915 32.1596 27.9469 31.6904C25.2551 31.4233 22.6992 30.6999 20.4492 29.2141C18.3828 27.8521 17.2612 25.9883 17.1117 23.6227C17.0573 22.743 17.1117 21.8958 18.3488 21.7655C19.552 21.6416 20.0618 22.2477 20.123 23.3034C20.2317 25.3757 21.5436 26.6465 23.3993 27.5523C25.1327 28.393 27.0156 28.7514 28.9325 28.9208C32.5148 29.2467 36.0766 29.2206 39.5774 28.3083C43.5879 27.2656 44.9813 25.5256 44.9678 21.6482C44.961 18.0965 44.961 5.90372 44.9678 2.3521C44.9678 1.00314 45.4572 0.364497 46.4836 0.436181C47.7615 0.527416 48.013 1.34852 47.9994 2.38468C47.9654 4.47656 47.9858 15.2031 47.9858 17.2885L47.979 17.295Z"
                    fill="#4FABFF"
                  />
                  <path
                    d="M32.6232 0.0386764C37.0484 0.0386764 41.4735 0.0386764 45.9055 0.0386764C46.7756 0.0386764 47.6456 0.0582265 47.9039 1.12045C48.169 2.2283 47.5369 2.98424 46.2182 2.99727C42.5951 3.01682 38.9721 3.04289 35.3558 2.98424C34.3362 2.96469 30.6519 2.95817 29.5643 2.98424C26.0364 3.05592 22.5018 3.01682 18.9671 3.00379C18.1921 3.00379 17.4172 2.95817 17.1385 2.05235C16.7919 0.924952 17.3561 0.123394 18.6884 0.07126C20.3809 -0.000424046 22.0871 0.0451931 23.7865 0.0386764C26.7366 0.0386764 29.6867 0.0386764 32.6368 0.0386764H32.6232Z"
                    fill="#4FABFF"
                  />
                  <path
                    d="M20.1162 8.32145C20.1162 10.661 20.1162 13.007 20.1162 15.3465C20.1162 15.8092 20.0958 16.2654 18.9878 16.4022C17.8323 16.5456 17.0438 16.2067 17.0302 15.5094C17.0098 13.5935 16.9826 11.6776 17.0438 9.76165C17.0641 9.22076 17.0709 7.27226 17.0438 6.69878C16.969 4.82848 17.0098 2.9647 17.0234 1.09439C17.0234 0.683838 17.0709 0.273284 18.0158 0.123399C19.1918 -0.0590694 20.0278 0.2407 20.0822 0.944508C20.157 1.84382 20.1094 2.74313 20.1162 3.64244C20.1162 5.20645 20.1162 6.76395 20.1162 8.32797V8.32145Z"
                    fill="#4FABFF"
                  />
                  <path
                    d="M23.1757 13.7499C23.1893 14.7404 23.8555 15.3726 24.8615 15.3595C25.7995 15.3465 26.4793 14.6557 26.4657 13.7108C26.4521 12.7984 25.7384 12.1142 24.7935 12.1207C23.8487 12.1207 23.1621 12.818 23.1757 13.7499ZM22.292 13.8216C22.2377 12.4465 23.2981 11.3517 24.7527 11.3061C25.8403 11.2735 27.295 12.036 27.3222 13.7173C27.3426 15.0207 26.3026 16.135 24.9431 16.1937C23.8011 16.2458 22.2377 15.4051 22.292 13.8216Z"
                    fill="white"
                  />
                  <path
                    d="M25.4799 15.0793C26.2983 15.0793 26.9617 14.4433 26.9617 13.6587C26.9617 12.8741 26.2983 12.238 25.4799 12.238C24.6615 12.238 23.998 12.8741 23.998 13.6587C23.998 14.4433 24.6615 15.0793 25.4799 15.0793Z"
                    fill="white"
                  />
                  <path
                    d="M39.7411 13.7499C39.7547 14.7404 40.4209 15.3725 41.4269 15.3595C42.365 15.3465 43.0447 14.6557 43.0311 13.7108C43.0175 12.7984 42.3038 12.1142 41.3589 12.1207C40.4141 12.1207 39.7275 12.818 39.7411 13.7499ZM38.8575 13.8215C38.8031 12.4465 39.8635 11.3517 41.3182 11.3061C42.4058 11.2735 43.8604 12.036 43.8876 13.7173C43.908 15.0206 42.868 16.135 41.5085 16.1936C40.3665 16.2458 38.8031 15.4051 38.8575 13.8215Z"
                    fill="white"
                  />
                  <path
                    d="M42.0448 15.1706C42.8632 15.1706 43.5267 14.5345 43.5267 13.7499C43.5267 12.9653 42.8632 12.3293 42.0448 12.3293C41.2264 12.3293 40.563 12.9653 40.563 13.7499C40.563 14.5345 41.2264 15.1706 42.0448 15.1706Z"
                    fill="white"
                  />
                  <path
                    d="M11 26.0303L0 18.6237V12.5076L11 5.0303V11.3763L4.38538 15.5657L11 19.6667V26.0303ZM9.59302 23.3258V20.5328L1.11462 15.5922V13.4268L8.85733 8.26104L9.59302 7.77021L1.11462 13.4268V17.7576L9.59302 23.3258Z"
                    fill="#4C9DE6"
                  />
                  <path
                    d="M53 5.0303L64 12.4369V18.553L53 26.0303V19.6843L59.6146 15.4949L53 11.3939V5.0303ZM54.407 7.73485V10.5278L63 15.5303L62.8854 17.6338L55.1427 22.7996L54.407 23.2904L62.8854 17.6338V13.303L54.407 7.73485Z"
                    fill="#4C9DE6"
                  />
                </svg>
                <h1 className="text-white text-2xl font-bold">Artifex</h1>
              </div>
              <h1 className="text-white text-xl pl-32">
                Choose a template to kickstart your project
              </h1>
            </div>
            <StorylaneEmbed />
          </div>
          <Templates />
        </div>
      </div>
      {showAlert && (
        <div
          className={`fixed bottom-5 right-5 bg-[#32de84] text-black p-5 rounded-lg shadow-lg z-50 transition-all duration-300 ease-in-out transform ${
            showAlert ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <p>Thanks for submission</p>
          <p>We will contact you soon :)</p>
        </div>
      )}
    </motion.div>
  );
}

// export default withProtectedRoute(Workspace);
export default Workspace;
