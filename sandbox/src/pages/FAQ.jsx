import { TempVariable } from "../constants/Tvar";

const FAQ = () => {
  const faqList = TempVariable.FAQ;
  return (
    <div className="bg-[#00305B] text-white px-12 py-15 max-md:px-4">
      <div className="container mx-auto space-y-8 max-md:space-y-5">
        <h2 className="font-[Mulish] text-4xl max-md:text-2xl font-bold text-center text-white">
          How to choose the right car insurance policy online?
        </h2>
        <div className="mx-auto grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-6">
          {faqList.map((fq, i) => (
            <div
              className="flex border border-[#065E9E] rounded-2xl p-7 max-md:p-4 gap-6 hover:shadow-xl/50 hover:shadow-[#065E9E] ease duration-150 cursor-help"
              key={i}
            >
              <span className="text-[#F26624] font-bold text-5xl">
                {fq.number}
              </span>
              <div className="space-y-3">
                <h2 className="text-lg font-bold font-[Mulish]">
                  {fq.question}
                </h2>
                <p className="text-base font-normal font-[Mulish]">
                  {fq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-base font-normal font-[Mulish]">
          Before buying car insurance online, read the policy details and fine
          print, and ask questions to clarify anything you need help
          understanding. Regularly reviewing your car insurance policy can help
          ensure that it continues to meet your needs and that you're not
          overpaying for coverage you don't need.
        </p>
      </div>
    </div>
  );
};
export default FAQ;
