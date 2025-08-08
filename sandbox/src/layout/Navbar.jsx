import logo from "../assets/images/Logo2.png";
import c1 from "../assets/images/c1.png";
import c3 from "../assets/images/c3.png";
import { useState } from "react";
import { IoChevronDownOutline } from "react-icons/io5";
import { IoIosCall } from "react-icons/io";
import { TempVariable } from "../constants/Tvar";
import Dropdown from "../components/reusable/DDComp";

const Navbar = () => {
  const [toggleNavigation, setToggleNavigation] = useState(false);
  const handleNavToggle = () => {
    setToggleNavigation(!toggleNavigation);
  };

  const navList = TempVariable.navBars;

  const dropdownItems = [
    { label: "Dashboard", href: "#" },
    { label: "Preview", href: "#" },
    { label: "Button", href: "#" },
    { label: "Subscribe", href: "#" },
  ];

  const handleItemClick = (item) => {
    console.log("Item clicked:", item);
  };

  return (
    <>
      {/* <header> */}
      <div className="w-full border-b border-gray-200 z-100">
        <div className="mx-auto px-4 max-md:px-2">
          <div className="flex flex-row max-md:flex-col justify-between items-center py-2 gap-y-2">
            <div className="flex items-center gap-3 max-md:gap-2">
              <a
                href="#"
                className="gap-2 flex items-center text-gray-700 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold"
              >
                <img src={c1} alt="call Number" className="" />
                1800 2666
              </a>
              |
              <a
                href="/callBack"
                className="gap-2 flex items-center text-gray-700 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold"
              >
                <IoIosCall />
                Call Back
              </a>
              |
              <a
                href="#"
                className="gap-2 flex items-center text-gray-700 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold shadow px-2 py-1 rounded-xl ease-in-out duration-150 hover:shadow-md"
              >
                <img src={c3} alt="Live Chat" className="" />
                Live Chat
              </a>
            </div>

            {/* Information Links */}
            <div className="flex items-center space-x-6 max-md:space-x-3">
              <a
                href="#"
                className="text-gray-600 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold flex items-center gap-0.5"
              >
                Renewals
                <IoChevronDownOutline className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="text-gray-600 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold flex items-center gap-0.5"
              >
                Support
                <IoChevronDownOutline className="h-4 w-4" />{" "}
              </a>
              <a
                href="#"
                className="text-gray-600 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold flex items-center gap-0.5"
              >
                Info Centre
                <IoChevronDownOutline className="h-4 w-4" />{" "}
              </a>
              <a
                href="#"
                className="text-gray-600 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold flex items-center gap-0.5"
              >
                Investor Relations
                <IoChevronDownOutline className="h-4 w-4" />{" "}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-gradient-to-t from-red-800 to-orange-400 sticky top-0 z-100">
        <div className="mx-auto px-4 max-md:px-2">
          <div className="flex items-center justify-between py-3 gap-4">
            <div className="flex-shrink-0">
              <a href="/">
                <img src={logo} alt="ICICI Lombard" className="" />
              </a>
            </div>

            <div className="md:hidden">
              <button
                className="text-white"
                type="button"
                onClick={handleNavToggle}
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>

            <div
              className={`${
                toggleNavigation
                  ? "absolute top-full left-0 right-0 bg-[#EC6608]"
                  : "hidden"
              } md:flex items-center justify-evenly z-1`}
            >
              {/* {navList.map((nl) => (
                <>
                  <a
                    href={nl.link}
                    className="cursor-pointer text-white ease-in-out duration-150 hover:bg-gray-100 hover:text-black rounded-md px-3 py-2 text-sm flex items-center font-semibold"
                  >
                    <span className="line-clamp line-clamp-1">{nl.text}</span>
                    <IoChevronDownOutline className="h-4 w-4" />
                  </a>
                </>
              ))} */}
              {navList.map((nl, index) => (
                <Dropdown
                  key={index}
                  buttonText={nl.text}
                  buttonIcon
                  buttonIconClass=""
                  buttonClass="rounded-md ps-2 pe-5 py-2 text-xs flex gap-1 items-center font-semibold hover:text-black"
                  openClass="text-black bg-white"
                  closeClass="text-white"
                  items={nl.nav}
                  itemClass="px-3 py-2 text-gray-600 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold flex items-center gap-0.5"
                  position="left"
                  onItemClick={handleItemClick}
                />
              ))}
            </div>

            {/* Login Button */}
            <div className={` flex-shrink-0`}>
              <button className="cursor-pointer flex items-center text-white ease-in-out duration-150 hover:bg-gray-100 hover:text-black px-4 py-2 text-sm font-medium shadow-sm rounded-md">
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* </header> */}
    </>
  );
};

export default Navbar;
