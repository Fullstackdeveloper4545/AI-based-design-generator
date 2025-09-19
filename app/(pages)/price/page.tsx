/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";
import { useState, useEffect } from "react";
import React from "react";
import { Element, animateScroll as scroll } from "react-scroll";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import {
  PricingSection,
  ProcessSection,
  StepsSection,
} from "../../components/Price";

import useTypeform from "../../hooks/useTypeform";
import useDemoForm from "../../hooks/useDemoForm";
import DemoForm from "../../components/forms/DemoForm";
import { typeformUrls } from "../../constants/typeformUrls";

{
  /* Типы формы */
}
type FormData = {
  input1: string;
  input2: string;
  selectedOptions: string[];
};

import { PhoneIcon, PlayCircleIcon } from "@heroicons/react/20/solid";
import GoogleTagManagerNoScript from "../../utils/GoogleTagManagerNoScript";
import Link from "next/link";
// import ExternalScripts from "../../utils/ExternalScripts";
interface CSSPropertiesWithCustomProps extends React.CSSProperties {
  "--active-slide-width"?: string;
}

const callsToAction = [
  { name: "Watch demo", href: "#", icon: PlayCircleIcon },
  { name: "Contact sales", href: "#", icon: PhoneIcon },
];

const Price = () => {
  // const [activeTab, setActiveTab] = useState(tabsData[0].id);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    // Показываем блок через 1 секунду после монтирования компонента
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    // Скрываем блок через 4 секунды после его появления
    const hideTimer = setTimeout(() => {}, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  const [formUrl, setFormUrl] = useState<string>("");

  const [activeForms, setActiveForms] = useState(
    Array(typeformUrls.length).fill(false)
  ); // Массив состояния для активных форм
  const [activeFormIndex, setActiveFormIndex] = useState<number | null>(null);
  const loadTypeformScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.typeformEmbed) {
        resolve(true);
      } else {
        const script = document.createElement("script");
        script.src = "https://embed.typeform.com/embed.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      }
    });
  };

  const { modalVisible, showCloseButton, openForm, closeForm, openRandomForm } =
    useTypeform(typeformUrls);

  const { isDemoFormOpen, openDemoForm, closeDemoForm } = useDemoForm();

  return (
    <>
      {/* <ExternalScripts /> */}

      <div className={`fade ${isVisible ? "show" : ""} relative`}>
        {isDemoFormOpen && (
          <div className="demo-form">
            <DemoForm
              closeDemoForm={closeDemoForm}
              isDemoFormOpen={isDemoFormOpen}
            />
          </div>
        )}
        {/* Шапка */}
        <Navbar openDemoForm={openDemoForm} />

        <GoogleTagManagerNoScript />

        <div
          className="grad relative isolate px-6 pt-4 lg:px-8 bg-white dark:bg-black"
          style={{ height: "auto" }}
        >
          <div
            className="mx-auto max-w-5xl py-4 sm:py-24 lg:py-24"
            style={{ paddingBottom: "0rem" }}
          >
            {/* Секция 1*/}
            <Element name="Pricing" className="text-center sec_price_header">
              <PricingSection
                openRandomForm={openRandomForm}
                activeForms={activeForms}
                modalVisible={modalVisible}
                showCloseButton={showCloseButton}
                closeForm={closeForm}
              />
            </Element>
            <div className="text-center sec_price_tabs py-24">
              <h1 className="text-black dark:text-white">
                Straightforword and price effecctive process
              </h1>
              <div className="heights text-black dark:text-white">
                {" "}
                <p>
                  We make software dev simple, it begins with your idea, and
                  continues with a structure timeline.
                </p>
              </div>
            </div>
            {/* Секция 2*/}
            <Element name="Process">
              <ProcessSection />
            </Element>

            {/* Секция 3*/}

            <Element name="Steps" className="flex_tabs ">
              <div className="text-center sec_price_tabs py-24">
                <h1 className="text-black dark:text-white">Essential Steps</h1>
                <p className="text-black dark:text-white">
                  Every software development process follows a simple and
                  structured process, we let you take control and follow the
                  roadmap and help you <Link href="/landing">along the way</Link>{" "}
                </p>
              </div>
            </Element>

            {/* Секция 4*/}
            <StepsSection />
          </div>
        </div>

        {/* footer */}
        <Footer />
      </div>
    </>
  );
};

export default Price;