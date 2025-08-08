import React, { useEffect, useRef, useState } from "react";
import { IoChevronDownOutline } from "react-icons/io5";

const useClickOutside = (handler) => {
  const domNode = useRef();

  useEffect(() => {
    const maybeHandler = (event) => {
      if (domNode.current && !domNode.current.contains(event.target)) {
        handler();
      }
    };

    document.addEventListener("mousedown", maybeHandler);

    return () => {
      document.removeEventListener("mousedown", maybeHandler);
    };
  }, [handler]);

  return domNode;
};

const Dropdown = ({
  // buttonIcon={<IoChevronDownOutline className="h-4 w-4" />},

  openClass,
  closeClass,
  conClass,
  buttonText,
  buttonIcon,
  buttonIconClass = "absolute right-[2%] top-[50%] -translate-y-1/2",
  buttonClass = "",
  items,
  dropdownClass = "",
  itemClass = "",
  position = "left",
  onItemClick,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const domNode = useClickOutside(() => {
    setDropdownOpen(false);
  });

  const positionClasses = {
    left: "left-0",
    right: "right-0",
    center: "left-1/2 transform -translate-x-1/2",
  };

  return (
    <div
      ref={domNode}
      className={`${conClass} relative`}
      onMouseEnter={() => setDropdownOpen(true)}
      onMouseLeave={() => setDropdownOpen(false)}
    >
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className={`relative cursor-pointer ease-in-out duration-150 ${
          dropdownOpen ? openClass : closeClass
        } ${buttonClass}`}
      >
        {buttonText}
        {buttonIcon && (
          <span
            className={`ease duration-150 absolute right-[2%] top-[50%] -translate-y-1/2 ${buttonIconClass} ${
              dropdownOpen ? "rotate-180" : ""
            }`}
          >
            {<IoChevronDownOutline className="h-4 w-4" /> || buttonIcon}
          </span>
        )}
      </button>
      <div
        className={`shadow-1 absolute z-40 min-w-full rounded-md bg-white py-3 transition-all ${
          positionClasses[position]
        } ${
          dropdownOpen
            ? "top-full opacity-100 visible h-auto"
            : "top-[90%] invisible opacity-0 h-0"
        } ${dropdownClass}`}
      >
        {items?.map((item, index) => (
          <DropdownItem
            key={index}
            label={item.text}
            href={item.link}
            onClick={() => {
              if (onItemClick) onItemClick(item);
              setDropdownOpen(false);
            }}
            className={itemClass}
          />
        ))}
      </div>
    </div>
  );
};

const DropdownItem = ({ label, href, onClick, className }) => {
  return (
    <a href={href} onClick={onClick} className={`${className}`}>
      {label}
    </a>
  );
};

// DropdownItem.propTypes = {
//   label: PropTypes.string.isRequired,
//   href: PropTypes.string,
//   onClick: PropTypes.func,
//   className: PropTypes.string,
// };

export default Dropdown;
