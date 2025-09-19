import React, { useState } from "react";
import { Link } from "react-scroll";
import { Dialog, DialogPanel, PopoverGroup } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import NextLink from "next/link";
import { useUserStore } from "../../store/userStore";
import DarkModeSwitcher from "../buttons/DarkModeSwitcher";
import Image from "next/image";
import useThemeStore from "../../store/themeStore";

interface NavbarProps {
  // openRandomForm: () => void;
  openDemoForm: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ openDemoForm }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // const [isVisible, setIsVisible] = useState(true);
  const user = useUserStore((state) => state.user);

  const themeMode = useThemeStore((state) => state.themeMode);

  return (
    <header className="bg-white dark:bg-black">
      <div className="fixed inset-x-0 top-0 bg-white dark:bg-black z-[1000] transition-colors duration-300 ease-linear shadow-md">
        <nav
          aria-label="Global"
          className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        >
          <div className="flex lg:flex-1" style={{ maxWidth: "200px" }}>
            <NextLink href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Junzi Tech Solutions</span>
              {themeMode === "light" ? (
                <Image
                  src="/images/logo-light.svg"
                  alt="Logo Light"
                  width={150}
                  height={50}
                />
              ) : (
                <Image
                  src="/images/logo.png"
                  alt="Logo Dark"
                  width={150}
                  height={50}
                />
              )}
            </NextLink>
          </div>
          <div className="flex flex-top">
            {/* {!user?.email ? (
              <NextLink
                href="/signin"
                className="menu_li text-sm font-normal leading-6 text-white"
                style={{ display: "block" }}
              >
                Sign In
              </NextLink>
            ) : (
              <NextLink
                href="/workspace"
                className="menu_li text-sm font-normal leading-6 text-white"
                style={{ display: "block" }}
              >
                Work Space
              </NextLink>
            )} */}
            <a
              href="https://cal.com/artifex"
              target="_blank"
              // onClick={openDemoForm}
              className="get_active menu_li text-sm font-normal leading-6 text-white"
            >
              Contact Us
            </a>
          </div>
          <div className="flex lg:hidden">
            {!mobileMenuOpen && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-black dark:text-white"
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon aria-hidden="true" className="h-6 w-6" />
              </button>
            )}
          </div>
          <PopoverGroup className="hidden lg:flex lg:gap-x-6">
            <Link
              to="home"
              smooth={true}
              duration={500}
              className="menu_li text-sm font-normal leading-6 text-black dark:text-white hover:cursor-pointer hover:text-gray-400 active:text-gray-400 focus:text-gray-400"
            >
              Home
            </Link>
            <Link
              to="features"
              smooth={true}
              duration={500}
              className="menu_li text-sm font-normal leading-6 text-black dark:text-white hover:cursor-pointer hover:text-gray-400 active:text-gray-400 focus:text-gray-400"
            >
              Features
            </Link>
            <Link
              to="product"
              smooth={true}
              duration={500}
              className="menu_li text-sm font-normal leading-6 text-black dark:text-white hover:cursor-pointer hover:text-gray-400 active:text-gray-400 focus:text-gray-400"
            >
              Product
            </Link>
            <Link
              to="clients"
              smooth={true}
              duration={500}
              className="menu_li text-sm font-normal leading-6 text-black dark:text-white hover:cursor-pointer hover:text-gray-400 active:text-gray-400 focus:text-gray-400"
            >
              Clients
            </Link>
            <Link
              to="help"
              smooth={true}
              duration={500}
              className="menu_li text-sm font-normal leading-6 text-black dark:text-white hover:cursor-pointer hover:text-gray-400 active:text-gray-400 focus:text-gray-400"
            >
              Help
            </Link>
          </PopoverGroup>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-6">
            <NextLink
              href="/price"
              className="menu_li text-sm font-normal leading-6 text-black dark:text-white hover:text-gray-400 active:text-gray-400 focus:text-gray-400"
            ></NextLink>
            {!user?.email ? (
              <NextLink
                href="/signin"
                className="menu_li text-sm font-normal leading-6 text-black dark:text-white"
                style={{ display: "block" }}
              >
                Sign In
              </NextLink>
            ) : (
              <NextLink
                href="/workspace"
                className="menu_li text-sm font-normal leading-6 text-black dark:text-white"
                style={{ display: "block" }}
              >
                Work Space
              </NextLink>
            )}
            <a
              // onClick={openDemoForm}
              href="https://cal.com/artifex"
              target="_blank"
              className="get_active menu_li text-sm font-normal leading-6 text-white shimmer2 items-center justify-center rounded-md"
            >
              Contact Us
            </a>
            <DarkModeSwitcher />
            {/**Для ПАРОЛЯ
           <a onClick={handleLogout} className="get_active_exit menu_li text-sm font-normal leading-6 text-white">
           Get out
        </a>
        */}
          </div>
        </nav>
      </div>
      <Dialog
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-10" />
        <DialogPanel
          className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white dark:bg-black px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10"
          style={{ zIndex: "999" }}
        >
          <div className="flex items-center justify-between">
            <span className="-m-1.5 p-1.5"></span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-white"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div
                className="space-y-2 py-12"
                style={{ borderBottom: "1px solid #5367d582" }}
              >
                <Link
                  to="home"
                  smooth={true}
                  duration={500}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobal_li -mx-3 block rounded-lg px-3 py-2 text-base font-normal leading-7 text-black dark:text-white hover:bg-indigo-900"
                >
                  Home
                </Link>
                <Link
                  to="features"
                  smooth={true}
                  duration={500}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobal_li -mx-3 block rounded-lg px-3 py-2 text-base font-normal leading-7 text-black dark:text-white hover:bg-indigo-900"
                >
                  Features
                </Link>
                <Link
                  to="product"
                  smooth={true}
                  duration={500}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobal_li -mx-3 block rounded-lg px-3 py-2 text-base font-normal leading-7 text-black dark:text-white hover:bg-indigo-900"
                >
                  Product
                </Link>
                <Link
                  to="clients"
                  smooth={true}
                  duration={500}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobal_li -mx-3 block rounded-lg px-3 py-2 text-base font-normal leading-7 text-black dark:text-white hover:bg-indigo-900"
                >
                  Clients
                </Link>
                <Link
                  to="help"
                  smooth={true}
                  duration={500}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobal_li -mx-3 block rounded-lg px-3 py-2 text-base font-normal leading-7 text-black dark:text-white hover:bg-indigo-900"
                >
                  Help
                </Link>
              </div>
              <div className="py-6">
                <NextLink
                  href="/price"
                  className="mobal_li -mx-3 block rounded-lg px-3 py-2 text-base font-normal leading-7 text-black dark:text-white hover:bg-indigo-900"
                  style={{ display: "block", paddingBottom: "15px" }}
                >
                  Pricing
                </NextLink>
                <DarkModeSwitcher />
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
};

export default Navbar;
