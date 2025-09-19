import React, { useState, useRef } from "react";
import "./Footer.css";
import Image from "next/image";
import useColorMode from "@/app/hooks/useColorMode";
import useThemeStore from "../../store/themeStore";

const Footer = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [animateOut, setAnimateOut] = useState(false);
  const timerRef = useRef<number | null>(null);

  const { themeMode } = useThemeStore();

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setShowMessage(true);
    setAnimateOut(false);

    timerRef.current = window.setTimeout(() => {
      setAnimateOut(true);
      timerRef.current = window.setTimeout(() => {
        setShowMessage(false);
        timerRef.current = null;
      }, 300);
    }, 3000);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full bg-white dark:bg-black">
      {/* Desktop Footer */}
      <footer className="hidden md:block mx-auto max-w-[1400px] text-center text-neutral-600 bg-white dark:bg-black lg:text-left">
        <div className="mx-6 py-10 text-center md:text-left">
          <div
            className="flex soc_full text-left"
            style={{ justifyItems: "center" }}
          >
            <div className="social_full_block">
              {/* Social Media Links */}
              <div className="social_block">
                {/* Instagram Link */}
                <a
                  href="https://www.instagram.com/software_artifex/"
                  target="_blank"
                  rel="noopener noreferrer" // Security best practice
                  className="social"
                  aria-label="Instagram" // Accessibility improvement
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="33"
                    height="33"
                    viewBox="0 0 33 33"
                    fill="none"
                  >
                    {/* Instagram SVG Path */}
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M16.5 24.75C21.0563 24.75 24.75 21.0563 24.75 16.5C24.75 11.9436 21.0563 8.25 16.5 8.25C11.9436 8.25 8.25 11.9436 8.25 16.5C8.25 21.0563 11.9436 24.75 16.5 24.75ZM16.5 22C19.5375 22 22 19.5375 22 16.5C22 13.4624 19.5375 11 16.5 11C13.4624 11 11 13.4624 11 16.5C11 19.5375 13.4624 22 16.5 22Z"
                      fill="#8A8A8A"
                    />
                    <path
                      d="M24.75 6.875C23.9906 6.875 23.375 7.49062 23.375 8.25C23.375 9.00939 23.9906 9.625 24.75 9.625C25.5094 9.625 26.125 9.00939 26.125 8.25C26.125 7.49062 25.5094 6.875 24.75 6.875Z"
                      fill="#8A8A8A"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M2.27419 5.87958C1.375 7.64435 1.375 9.95457 1.375 14.575V18.425C1.375 23.0454 1.375 25.3557 2.27419 27.1204C3.06515 28.6727 4.32723 29.9348 5.87958 30.7257C7.64435 31.625 9.95457 31.625 14.575 31.625H18.425C23.0454 31.625 25.3557 31.625 27.1204 30.7257C28.6727 29.9348 29.9348 28.6727 30.7257 27.1204C31.625 25.3557 31.625 23.0454 31.625 18.425V14.575C31.625 9.95457 31.625 7.64435 30.7257 5.87958C29.9348 4.32723 28.6727 3.06515 27.1204 2.27419C25.3557 1.375 23.0454 1.375 18.425 1.375H14.575C9.95457 1.375 7.64435 1.375 5.87958 2.27419C4.32723 3.06515 3.06515 4.32723 2.27419 5.87958ZM18.425 4.125H14.575C12.2194 4.125 10.6181 4.12714 9.38036 4.22826C8.1747 4.32677 7.55815 4.50531 7.12805 4.72446C6.09316 5.25177 5.25177 6.09316 4.72446 7.12805C4.50531 7.55815 4.32677 8.1747 4.22826 9.38036C4.12714 10.6181 4.125 12.2194 4.125 14.575V18.425C4.125 20.7806 4.12714 22.3818 4.22826 23.6196C4.32677 24.8253 4.50531 25.4419 4.72446 25.872C5.25177 26.9068 6.09316 27.7482 7.12805 28.2755C7.55815 28.4947 8.1747 28.6733 9.38036 28.7717C10.6181 28.8728 12.2194 28.875 14.575 28.875H18.425C20.7806 28.875 22.3818 28.8728 23.6196 28.7717C24.8253 28.6733 25.4419 28.4947 25.872 28.2755C26.9068 27.7482 27.7482 26.9068 28.2755 25.872C28.4947 25.4419 28.6733 24.8253 28.7717 23.6196C28.8728 22.3818 28.875 20.7806 28.875 18.425V14.575C28.875 12.2194 28.8728 10.6181 28.7717 9.38036C28.6733 8.1747 28.4947 7.55815 28.2755 7.12805C27.7482 6.09316 26.9068 5.25177 25.872 4.72446C25.4419 4.50531 24.8253 4.32677 23.6196 4.22826C22.3818 4.12714 20.7806 4.125 18.425 4.125Z"
                      fill="#8A8A8A"
                    />
                  </svg>
                  <p className="hover:text-black dark:text-white">Instagram</p>
                </a>

                {/* LinkedIn Link */}
                <a
                  href="https://www.linkedin.com/company/junzitechsolutions"
                  target="_blank"
                  rel="noopener noreferrer" // Security best practice
                  className="social"
                  aria-label="LinkedIn" // Accessibility improvement
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="33"
                    height="33"
                    viewBox="0 0 33 33"
                    fill="none"
                  >
                    {/* LinkedIn SVG Path */}
                    <path
                      d="M8.9375 11C10.0766 11 11 10.0766 11 8.9375C11 7.79841 10.0766 6.875 8.9375 6.875C7.79841 6.875 6.875 7.79841 6.875 8.9375C6.875 10.0766 7.79841 11 8.9375 11Z"
                      fill="#8A8A8A"
                    />
                    <path
                      d="M6.875 13.75C6.875 12.9906 7.49062 12.375 8.25 12.375H9.625C10.3844 12.375 11 12.9906 11 13.75V24.75C11 25.5094 10.3844 26.125 9.625 26.125H8.25C7.49062 26.125 6.875 25.5094 6.875 24.75V13.75Z"
                      fill="#8A8A8A"
                    />
                    <path
                      d="M15.125 26.125H16.5C17.2594 26.125 17.875 25.5094 17.875 24.75V18.5625C17.875 16.5 22 15.125 22 17.875V24.7506C22 25.51 22.6156 26.125 23.375 26.125H24.75C25.5094 26.125 26.125 25.5094 26.125 24.75V16.5C26.125 13.75 24.0625 12.375 21.3125 12.375C18.5625 12.375 17.875 14.4375 17.875 14.4375V13.75C17.875 12.9906 17.2594 12.375 16.5 12.375H15.125C14.3656 12.375 13.75 12.9906 13.75 13.75V24.75C13.75 25.5094 14.3656 26.125 15.125 26.125Z"
                      fill="#8A8A8A"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M27.5 1.375C29.7782 1.375 31.625 3.22183 31.625 5.5V27.5C31.625 29.7782 29.7782 31.625 27.5 31.625H5.5C3.22183 31.625 1.375 29.7782 1.375 27.5V5.5C1.375 3.22183 3.22183 1.375 5.5 1.375H27.5ZM27.5 4.125C28.2594 4.125 28.875 4.74061 28.875 5.5V27.5C28.875 28.2594 28.2594 28.875 27.5 28.875H5.5C4.74061 28.875 4.125 28.2594 4.125 27.5V5.5C4.125 4.74061 4.74061 4.125 5.5 4.125H27.5Z"
                      fill="#8A8A8A"
                    />
                  </svg>
                  <p className="hover:text-black dark:text-white">Linkedin</p>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="p-6 text-left podfooter">
          <div className="flex justify-start" style={{ alignItems: "center" }}>
            {/* Logo based on theme */}
            {themeMode === "light" ? (
              <Image
                src="/images/logo-light.svg"
                alt="Logo Light"
                width={150}
                height={50}
                priority // Improve loading performance
              />
            ) : (
              <Image
                src="/images/logo.png"
                alt="Logo Dark"
                width={150}
                height={50}
                priority // Improve loading performance
              />
            )}
            <p className="text-black dark:text-white ml-4">
              JUNZI TECH SOLUTIONS CORP 254 CHAPMAN 208 STE NEWARK DE 19702-5422
              <br />
              Copyright 2025. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Footer */}
      <footer className="block md:hidden mx-auto max-w-[1400px] text-center text-neutral-600 bg-white dark:bg-black">
        <div className="p-6 text-left">
          <div className="flex justify-start" style={{ alignItems: "center" }}>
            {themeMode === "light" ? (
              <Image
                src="/images/logo-light.svg"
                alt="Logo Light"
                width={150}
                height={50}
                priority // Improve loading performance
              />
            ) : (
              <Image
                src="/images/logo.png"
                alt="Logo Dark"
                width={150}
                height={50}
                priority // Improve loading performance
              />
            )}
          </div>
          <div className="mt-4">
            <div className="flex items-center">
              <input
                type="email"
                placeholder="Your email here"
                className="p-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow"
                style={{ borderRight: "none" }} // Remove the right border to blend with the button
              />
              <button className="p-2 bg-blue-500 text-white rounded-r hover:bg-blue-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
          <p className="text-black dark:text-white mt-4">
            JUNZI TECH SOLUTIONS CORP254CHAPMAN 208 STENEWARKDE19702-5422
          </p>
          <div className="border-t border-black dark:border-white mt-4"></div>

          <div className="social_block mt-4">
            <a
              href="https://www.instagram.com/software_artifex/"
              target="_blank"
              rel="noopener noreferrer" // Security best practice
              className="social"
              aria-label="Instagram" // Accessibility improvement
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="33"
                height="33"
                viewBox="0 0 33 33"
                fill="none"
              >
                {/* Instagram SVG Path */}
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M16.5 24.75C21.0563 24.75 24.75 21.0563 24.75 16.5C24.75 11.9436 21.0563 8.25 16.5 8.25C11.9436 8.25 8.25 11.9436 8.25 16.5C8.25 21.0563 11.9436 24.75 16.5 24.75ZM16.5 22C19.5375 22 22 19.5375 22 16.5C22 13.4624 19.5375 11 16.5 11C13.4624 11 11 13.4624 11 16.5C11 19.5375 13.4624 22 16.5 22Z"
                  fill="#8A8A8A"
                />
                <path
                  d="M24.75 6.875C23.9906 6.875 23.375 7.49062 23.375 8.25C23.375 9.00939 23.9906 9.625 24.75 9.625C25.5094 9.625 26.125 9.00939 26.125 8.25C26.125 7.49062 25.5094 6.875 24.75 6.875Z"
                  fill="#8A8A8A"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M2.27419 5.87958C1.375 7.64435 1.375 9.95457 1.375 14.575V18.425C1.375 23.0454 1.375 25.3557 2.27419 27.1204C3.06515 28.6727 4.32723 29.9348 5.87958 30.7257C7.64435 31.625 9.95457 31.625 14.575 31.625H18.425C23.0454 31.625 25.3557 31.625 27.1204 30.7257C28.6727 29.9348 29.9348 28.6727 30.7257 27.1204C31.625 25.3557 31.625 23.0454 31.625 18.425V14.575C31.625 9.95457 31.625 7.64435 30.7257 5.87958C29.9348 4.32723 28.6727 3.06515 27.1204 2.27419C25.3557 1.375 23.0454 1.375 18.425 1.375H14.575C9.95457 1.375 7.64435 1.375 5.87958 2.27419C4.32723 3.06515 3.06515 4.32723 2.27419 5.87958ZM18.425 4.125H14.575C12.2194 4.125 10.6181 4.12714 9.38036 4.22826C8.1747 4.32677 7.55815 4.50531 7.12805 4.72446C6.09316 5.25177 5.25177 6.09316 4.72446 7.12805C4.50531 7.55815 4.32677 8.1747 4.22826 9.38036C4.12714 10.6181 4.125 12.2194 4.125 14.575V18.425C4.125 20.7806 4.12714 22.3818 4.22826 23.6196C4.32677 24.8253 4.50531 25.4419 4.72446 25.872C5.25177 26.9068 6.09316 27.7482 7.12805 28.2755C7.55815 28.4947 8.1747 28.6733 9.38036 28.7717C10.6181 28.8728 12.2194 28.875 14.575 28.875H18.425C20.7806 28.875 22.3818 28.8728 23.6196 28.7717C24.8253 28.6733 25.4419 28.4947 25.872 28.2755C26.9068 27.7482 27.7482 26.9068 28.2755 25.872C28.4947 25.4419 28.6733 24.8253 28.7717 23.6196C28.8728 22.3818 28.875 20.7806 28.875 18.425V14.575C28.875 12.2194 28.8728 10.6181 28.7717 9.38036C28.6733 8.1747 28.4947 7.55815 28.2755 7.12805C27.7482 6.09316 26.9068 5.25177 25.872 4.72446C25.4419 4.50531 24.8253 4.32677 23.6196 4.22826C22.3818 4.12714 20.7806 4.125 18.425 4.125Z"
                  fill="#8A8A8A"
                />
              </svg>
              <p className="hover:text-black dark:text-white">Instagram</p>
            </a>
            <a
              href="https://www.linkedin.com/company/junzitechsolutions"
              target="_blank"
              rel="noopener noreferrer" // Security best practice
              className="social"
              aria-label="LinkedIn" // Accessibility improvement
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="33"
                height="33"
                viewBox="0 0 33 33"
                fill="none"
              >
                {/* LinkedIn SVG Path */}
                <path
                  d="M8.9375 11C10.0766 11 11 10.0766 11 8.9375C11 7.79841 10.0766 6.875 8.9375 6.875C7.79841 6.875 6.875 7.79841 6.875 8.9375C6.875 10.0766 7.79841 11 8.9375 11Z"
                  fill="#8A8A8A"
                />
                <path
                  d="M6.875 13.75C6.875 12.9906 7.49062 12.375 8.25 12.375H9.625C10.3844 12.375 11 12.9906 11 13.75V24.75C11 25.5094 10.3844 26.125 9.625 26.125H8.25C7.49062 26.125 6.875 25.5094 6.875 24.75V13.75Z"
                  fill="#8A8A8A"
                />
                <path
                  d="M15.125 26.125H16.5C17.2594 26.125 17.875 25.5094 17.875 24.75V18.5625C17.875 16.5 22 15.125 22 17.875V24.7506C22 25.51 22.6156 26.125 23.375 26.125H24.75C25.5094 26.125 26.125 25.5094 26.125 24.75V16.5C26.125 13.75 24.0625 12.375 21.3125 12.375C18.5625 12.375 17.875 14.4375 17.875 14.4375V13.75C17.875 12.9906 17.2594 12.375 16.5 12.375H15.125C14.3656 12.375 13.75 12.9906 13.75 13.75V24.75C13.75 25.5094 14.3656 26.125 15.125 26.125Z"
                  fill="#8A8A8A"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M27.5 1.375C29.7782 1.375 31.625 3.22183 31.625 5.5V27.5C31.625 29.7782 29.7782 31.625 27.5 31.625H5.5C3.22183 31.625 1.375 29.7782 1.375 27.5V5.5C1.375 3.22183 3.22183 1.375 5.5 1.375H27.5ZM27.5 4.125C28.2594 4.125 28.875 4.74061 28.875 5.5V27.5C28.875 28.2594 28.2594 28.875 27.5 28.875H5.5C4.74061 28.875 4.125 28.2594 4.125 27.5V5.5C4.125 4.74061 4.74061 4.125 5.5 4.125H27.5Z"
                  fill="#8A8A8A"
                />
              </svg>
              <p className="hover:text-black dark:text-white">Linkedin</p>
            </a>
            <p className="text-center text-black dark:text-white mt-4">
              @Copyright2025
            </p>
          </div>
        </div>
      </footer>

      {/* Popup Message */}
      {showMessage && (
        <div
          className={`popup-message ${
            animateOut ? "fade-out" : "fade-in"
          } text-black flex flex-col justify-center items-center gap-5`}
          role="alert" // Accessibility improvement
        >
          <Image
            src="/images/logo AIX.png"
            alt="Junzi Logo"
            width={100}
            height={100}
            priority // Improve loading performance
          />
          <p style={{ color: "black" }}>
            This section is currently under development
          </p>
        </div>
      )}
    </div>
  );
};

export default Footer;
