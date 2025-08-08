import { TempVariable } from "../constants/Tvar";

const CarInsuranceBuyingGuide = () => {
  const carInsuranceBuyingGuideList = TempVariable.CarInsuranceBuyingGuide;
  return (
    <>
      <div className="bg-[#F8F6F6] p-12 max-md:p-4 space-y-7 max-md:space-y-5">
        <div className="text-center">
          <h2 className="font-[Mulish] text-4xl max-md:text-2xl font-bold">
            Things to keep in mind while buying a car insurance policy
          </h2>
        </div>
        <div className="mx-auto grid grid-cols-2 max-md:grid-cols-1 max-sm:grid-cols-1 gap-5">
          {carInsuranceBuyingGuideList?.map((cg, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-white rounded-xl px-8 py-6 max-md:p-4 hover:shadow-xl ease duration-250 cursor-help"
            >
              <img src={cg.img} alt="location" />
              <div className="flex flex-col">
                <span className="font-bold font-[Mulish] text-xl text-[#EC6625]">
                  {cg.question}
                </span>
                <small className="font-normal text-sm  font-[Mulish]">
                  {cg.answer}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
export default CarInsuranceBuyingGuide;
