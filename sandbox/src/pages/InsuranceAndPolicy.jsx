import { GrLinkNext, GrLinkPrevious } from "react-icons/gr";
import { TempVariable } from "../constants/Tvar";
import Slider from "react-slick";

const InsuranceAndPolicy = () => {
  const insurances = TempVariable.typesOfInsurances;
  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: (
      <div className="">
        <GrLinkNext
          size={40}
          className="border border-[#CBCDCE] text-[#CBCDCE] bg-white hover:bg-[#EC6625] hover:text-white shadow-md hover:shadow-2 hover:border-[#EC6625] rounded-full p-2 ease duration-150"
        />
      </div>
    ),
    prevArrow: (
      <div className="">
        <GrLinkPrevious
          size={40}
          className="border border-[#CBCDCE] text-[#CBCDCE] bg-white hover:bg-[#EC6625] hover:text-white shadow-md hover:shadow-2 hover:border-[#EC6625] rounded-full p-2 ease duration-150"
        />
      </div>
    ),
  };
  return (
    <div className="bg-[#FFF2EB]">
      <div className="space-y-7 container p-10 max-md:px-6 max-md:py-8 mx-auto">
        <h2 className="font-[Mulish] text-4xl max-md:text-2xl font-bold text-center">
          What are the different types of car insurance policies?{" "}
        </h2>
        <Slider {...settings} className="insurances">
          {insurances.map((insu) => (
            <div>
              <div className="bg-white p-10 max-md:p-6 flex max-lg:flex-col items-center gap-18 max-md:gap-4 rounded-2xl">
                <img src={insu.img} alt="insuimg" />
                <div className="space-y-3">
                  <h3 className="font-bold text-xl font-[Mulish]">
                    {insu.header}
                  </h3>
                  <p>{insu.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};
export default InsuranceAndPolicy;
