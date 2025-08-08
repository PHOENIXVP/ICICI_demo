import Tabs from "../components/reusable/Tabs";
import { TempVariable } from "../constants/Tvar";
import Exclusions from "./Exclusions";
import Inclusions from "./Inclusions";

const PolicyCoverageDetails = () => {
  const policyCoverageDetailsList = TempVariable.FAQ;
  return (
    <>
      <div className="container mx-auto space-y-8 max-md:space-y-5 px-8 py-15 max-md:px-4 max-md:py-10">
        <h2 className="font-[Mulish] text-4xl max-md:text-2xl font-bold text-center">
          What&#8217;s included and what&#8217;s not?{" "}
        </h2>
        <div className="mx-auto border-b border-[#D8D4D3]">
          <Tabs
            defaultActiveKey="inclusions"
            tabClassName="outline-0 text-base font-bold font-[Mulish] px-7 py-3 max-md:px-5 border-b-3 ease duration-150 cursor-pointer"
            activeTabClassName="border-[#EC6625] text-[#EC6625]"
            inactiveTabClassName="border-white hover:text-[#EC6625]"
            contentClassName="py-10 px-9 max-md:p-5"
            tabs={[
              {
                eventKey: "inclusions",
                title: "Inclusions",
                content: <Inclusions />,
              },
              {
                eventKey: "exclusions",
                title: "Exclusions",
                content: <Exclusions />,
              },
            ]}
          />
        </div>
        <div className="flex flex-wrap justify-between">
          <span className="font-bold text-base font-[Mulish]">
            Policy documents:
          </span>
          <a
            href=""
            className="underline text-[#EC6625] ease-in-out duration-150 hover:text-blue-600 font-bold text-sm font-[Mulish]"
          >
            Private car package policy wordings
          </a>
          |
          <a
            href=""
            className="underline text-[#EC6625] ease-in-out duration-150 hover:text-blue-600 font-bold text-sm font-[Mulish]"
          >
            Stand-alone own damage private car insurance policy wording
          </a>
          |
          <a
            href=""
            className="underline text-[#EC6625] ease-in-out duration-150 hover:text-blue-600 font-bold text-sm font-[Mulish]"
          >
            Private car liability policy wording
          </a>
        </div>
      </div>
    </>
  );
};
export default PolicyCoverageDetails;
