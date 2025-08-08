import { FaCircleCheck } from "react-icons/fa6";
const Inclusions = () => {
  return (
    <>
      <h2 className="text-base font-bold font-[Mulish]  mb-5">
        What&#8217;s included:
      </h2>

      <ul className="grid grid-cols-2 text-base font-normal font-[Mulish] gap-5 max-md:gap-3">
        <li className="flex gap-2 items-center">
          <FaCircleCheck className="text-[#26BA40]" />
          Coverage for natural disasters like earthquakes, floods, fires and
          storms
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleCheck className="text-[#26BA40]" />
          ₹15 lakh Personal Accident Cover
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleCheck className="text-[#26BA40]" />
          Cashless repairs in 5100+ network garages
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleCheck className="text-[#26BA40]" />9 add ons to choose from
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleCheck className="text-[#26BA40]" />
          Coverage for theft, accidents and terrorist activities
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleCheck className="text-[#26BA40]" />
          Third-party legal liabilities cover
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleCheck className="text-[#26BA40]" />
          No claim bonus up to 50%
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleCheck className="text-[#26BA40]" />
          Instant claim settlement via InstaSpect
        </li>
      </ul>
    </>
  );
};
export default Inclusions;
