import { FaCircleXmark } from "react-icons/fa6";

const Exclusions = () => {
  return (
    <>
      <h2 className="text-base font-bold font-[Mulish]  mb-5">
        What&#8217;s Exclusions:
      </h2>

      <ul className="grid grid-cols-2 text-base font-normal font-[Mulish] gap-5 max-md:gap-3">
        <li className="flex gap-2 items-center">
          <FaCircleXmark className="text-[red]" />
          Car wear & tear and aging
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleXmark className="text-[red]" />
          Mechanical or electrical breakdown
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleXmark className="text-[red]" />
          Damages while driving under the influence of drugs or liquor
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleXmark className="text-[red]" />
          Damages while driving without a valid license
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleXmark className="text-[red]" />
          Any consequential loss
        </li>
        <li className="flex gap-2 items-center">
          <FaCircleXmark className="text-[red]" />
          Loss/damage due to war, mutiny or nuclear risk
        </li>
      </ul>
    </>
  );
};
export default Exclusions;
