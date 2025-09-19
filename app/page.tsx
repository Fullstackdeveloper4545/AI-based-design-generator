/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useEffect } from "react";
import "./custom-slider.css";
import "./globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Element, animateScroll as scroll } from "react-scroll";

import { Navbar, Footer } from "./components/layout";
import DemoForm from "./components/forms/DemoForm";

import {
  HomeSection,
  FeaturesSection,
  FaqAccordion,
  ClientsSection,
  WhyJunziTech,
  ProductSection,
  HowItWorks,
  TabsContainer,
} from "./components/Home";

import useTypeform from "./hooks/useTypeform";
import useDemoForm from "./hooks/useDemoForm";
import { typeformUrls } from "./constants/typeformUrls";

{
  /* Типы формы */
}
type FormData = {
  input1: string;
  input2: string;
  selectedOptions: string[];
};

import { PhoneIcon, PlayCircleIcon } from "@heroicons/react/20/solid";
// import ExternalScripts from "./utils/ExternalScripts";
import GoogleTagManagerNoScript from "./utils/GoogleTagManagerNoScript";

const callsToAction = [
  { name: "Watch demo", href: "#", icon: PlayCircleIcon },
  { name: "Contact sales", href: "#", icon: PhoneIcon },
];

export default function Example() {
  const [animate, setAnimate] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (animate) {
      const timeout = setTimeout(() => {
        setAnimate(false);
      }, 250);

      return () => clearTimeout(timeout);
    }
  }, [animate]);

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    input1: "",
    input2: "",
    selectedOptions: [],
  });

  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Код, использующий window
      const storedAuthStatus = localStorage.getItem("isAuthenticated");
      if (storedAuthStatus === "true") {
        setIsAuthenticated(true);
      }

      setLoading(false);

      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 300);

      const hideTimer = setTimeout(() => {
        // ваш код для скрытия блока
      }, 5000);

      const handleResize = () => {
        setWindowWidth(window.innerWidth);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        clearTimeout(timer);
        clearTimeout(hideTimer);
        window.removeEventListener("resize", handleResize);
      };
    }
  }, []);

  const [formUrl, setFormUrl] = useState<string>("");

  const [activeForms, setActiveForms] = useState(
    Array(typeformUrls.length).fill(false)
  ); // Массив состояния для активных форм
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

  {
    return (
      <>
        {/* <ExternalScripts /> */}
        {/**  <Script
        src="https://embed.typeform.com/embed.js"
        strategy="afterInteractive" // Загружайте скрипт после интерактивной части страницы
        onLoad={() => {
          console.log('Typeform script loaded'); // Отладка
        }}
        />*/}

        <div className={`fade ${isVisible ? "show" : ""} relative`}>
          {isDemoFormOpen && (
            <div className="demo-form">
              <DemoForm
                closeDemoForm={closeDemoForm}
                isDemoFormOpen={isDemoFormOpen}
              />
            </div>
          )}
          <Navbar openDemoForm={openDemoForm} />
          <GoogleTagManagerNoScript />
          <Element name="home">
            <HomeSection
              openRandomForm={openRandomForm}
              modalVisible={modalVisible}
              closeForm={closeForm}
              showCloseButton={showCloseButton}
            />
          </Element>
          <Element name="features">
            <FeaturesSection openRandomForm={openRandomForm} />
          </Element>
          <WhyJunziTech />

          <TabsContainer openRandomForm={openRandomForm} />
          <HowItWorks openRandomForm={openRandomForm} />
          <Element name="product">
            <ProductSection />
          </Element>
          <Element name="clients">
            <ClientsSection />
          </Element>
          <Element name="help">
            <FaqAccordion />
          </Element>
          <Footer />
        </div>
      </>
    );
  }
}
