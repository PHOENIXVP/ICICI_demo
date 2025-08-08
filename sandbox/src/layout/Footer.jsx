import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import footerLogo from "../assets/images/footerLogo.png";
import Dropdown from "../components/reusable/DDComp";
import { FaXTwitter } from "react-icons/fa6";
const Footer = () => {
  return (
    <>
      <footer className="px-10 py-15 max-md:px-4 max-md:py-4 bg-[#ECE9E9]">
        <div className="flex max-md:flex-col gap-x-10 gap-y-4">
          <div className="basis-2/5 space-y-7 max-md:space-y-5">
            <img src={footerLogo} alt="footerLogo" />
            <address className="text-base font-normal space-y-3 not-italic">
              <strong className="font-normal block">
                ICICI Lombard General Insurance Company Limited,{" "}
              </strong>

              <p className="text-xs font-normal">
                ICICI Lombard House, 414, Veer Savarkar Marg, Near Siddhi
                Vinayak Temple, Prabhadevi, Mumbai - 400025.
              </p>

              <a
                className="text-xs font-normal"
                href="mailto:customersupport@icicilombard.com"
              >
                Email: customersupport@icicilombard.com
              </a>

              <a className="text-xs font-normal" href="tel:022 61961323">
                Fax no - 022 61961323
              </a>
            </address>
            <div className="flex gap-5 max-md:gap-3">
              <a href="" className="hover:text-blue-600 ease duration-150">
                <FaFacebookF />
              </a>
              <a href="" className="hover:text-blue-600 ease duration-150">
                <FaLinkedinIn />
              </a>
              <a href="" className="hover:text-blue-600 ease duration-150">
                <FaXTwitter />
              </a>
              <a href="" className="hover:text-blue-600 ease duration-150">
                <FaYoutube />
              </a>
              <a href="" className="hover:text-blue-600 ease duration-150">
                <FaInstagram />
              </a>
            </div>
          </div>
          <div className="basis-3/5 space-y-6 max-md:space-y-4 text-xs font-normal">
            <p>
              ICICI Lombard General Insurance Ltd. is one of the largest private
              sector general insurance company in India offering insurance
              coverage for motor, health, travel, home, student travel and more.
              Policies can be purchased and renewed online as well. Immediate
              issuance of policy copy online.
            </p>

            <p>
              ICICI trade logo displayed above belongs to ICICI Bank and is used
              by ICICI Lombard GIC Ltd. under license and Lombard logo belongs
              to ICICI Lombard GIC Ltd assigned by Northbridge Financial
              Corporation solely for the territory of India. Insurance is the
              subject matter of the solicitation. The advertisement contains
              only an indication of cover offered. For more details on risk
              factors, terms, conditions and exclusions, please read the sales
              brochure carefully before concluding a sale. CIN:
              L67200MH2000PLC129408
            </p>

            <Dropdown
              buttonText="Group companies"
              buttonIcon
              conClass="relative w-75"
              buttonIconClass=""
              buttonClass="w-full text-[#6C6C6C] pe-5 py-2 flex gap-1 items-center text-base font-normal border-b border-[#C7C1BF]"
              openClass=""
              closeClass=""
              items={[
                { text: "Banking and Finance", link: "#Banking and Finance" },
                { text: "Insurance", link: "#Insurance" },
                { text: "Investments", link: "#Investments" },
              ]}
              itemClass="px-3 py-2 text-gray-600 ease-in-out duration-150 hover:text-blue-600 text-sm max-md:text-xs font-semibold flex items-center gap-0.5"
              position="left"
              // onItemClick={handleItemClick}
            />
          </div>
        </div>
      </footer>
    </>
  );
};
export default Footer;
