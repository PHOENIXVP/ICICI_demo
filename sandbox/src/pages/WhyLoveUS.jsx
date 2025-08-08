import img1 from "../assets/images/location.png";
import img2 from "../assets/images/instant motor_icn.png";
import img3 from "../assets/images/support.png";
const WhyLoveUS = () => {
  return (
    <div className="bg-[#F8F6F6] p-12 max-md:p-4 space-y-7 max-md:space-y-5">
      <div className="text-center">
        <h2 className="font-[Mulish] text-4xl max-md:text-2xl font-bold">
          Why our customers love us?
        </h2>
        <span className="font-[Mulish] text-[#575757] font-normal text-base">
          And, we think you will too.
        </span>
      </div>
      <div className="mx-auto grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5">
        <div className="flex items-center gap-3 bg-white rounded-xl px-8 py-6 max-md:p-4 hover:shadow-xl ease duration-150">
          <img src={img1} alt="location" />
          <div className="flex flex-col">
            <span className="font-bold font-[Mulish] text-xl text-[#EC6625]">
              6100+ cashless garages C{" "}
            </span>
            <small className="font-normal text-sm  font-[Mulish]">
              for a hassle-free service
            </small>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-white rounded-xl px-8 py-6 max-md:p-4 hover:shadow-xl ease duration-150">
          <img src={img2} alt="location" />
          <div className="flex flex-col">
            <span className="font-bold font-[Mulish] text-xl text-[#EC6625]">
              Instant motor claims
            </span>
            <small className="font-normal text-sm  font-[Mulish]">
              through our IL Take Care app
            </small>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-white rounded-xl px-8 py-6 max-md:p-4 hover:shadow-xl ease duration-150">
          <img src={img3} alt="location" />
          <div className="flex flex-col">
            <span className="font-bold font-[Mulish] text-xl text-[#EC6625]">
              Reliable customer support
            </span>
            <small className="font-normal text-sm  font-[Mulish]">
              Call centre Mail 265 branches
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};
export default WhyLoveUS;
