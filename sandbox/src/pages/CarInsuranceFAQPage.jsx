import Tabs from "../components/reusable/Tabs";
import General from "./General";

const CarInsuranceFAQPage = () => {
  return (
    <div className="bg-[#F8F6F6]">
      <div className="container mx-auto py-8 space-y-8">
        <h2 className="text-center text-4xl max-md:text-2xl font-bold">
          Get answers to common questions about car insurance policy{" "}
        </h2>
        <div className="max-w-[70%] max-md:max-w-[90%] mx-auto space-y-8">
          <div className="mx-auto">
            <Tabs
              defaultActiveKey="general"
              tabClassName="outline-0 text-base font-bold font-[Mulish] px-7 py-3 max-md:px-5 border-b-3 ease duration-150 cursor-pointer"
              activeTabClassName="border-[#EC6625] text-[#EC6625]"
              inactiveTabClassName="border-white hover:text-[#EC6625]"
              contentClassName="py-10 px-9 max-md:p-5"
              tabs={[
                {
                  eventKey: "general",
                  title: "General",
                  content: <General />,
                },
                {
                  eventKey: "cover",
                  title: "Coverns",
                  content: "<Cover />",
                },
                {
                  eventKey: "premium",
                  title: "Premium",
                  content: "<Premium />",
                },
                {
                  eventKey: "claims",
                  title: "Claimss",
                  content: "<Claims />",
                },
                {
                  eventKey: "policy",
                  title: "Policys",
                  content: "<Policy />",
                },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default CarInsuranceFAQPage;
