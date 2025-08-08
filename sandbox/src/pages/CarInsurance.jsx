import car from "../assets/images/B3Car.png";
const CarInsurance = () => {
  return (
    <div className="container mx-auto p-10 max-md:p-4 space-y-7 max-md:space-y-5 flex flex-row max-md:flex-col items-center gap-8 max-md:gap-4">
      <img src={car} alt="car" className="max-w-[50%]" />
      <div className="">
        <h2 className="font-[Mulish] text-4xl max-md:text-2xl font-bold">
          What is car insurance?
        </h2>
        <span className="font-[Mulish] text-[#575757] font-normal text-base">
          A comprehensive car insurance policy, also known as motor package
          insurance, saves you money when your car is damaged in an accident or
          natural calamity. It also covers your vehicle against theft and
          burglary. At times, you may end up hurting others or damaging property
          in an accident. A car insurance policy covers such third-party
          liabilities as well. If you own a car in India, having third party car
          insurance is a must for you. That’s why it’s crucial to buy and renew
          your policy on time to stay on the right side of the law and be
          covered against car damages. At an affordable premium, our reliable
          car insurance policy protects you against all these risks so that you
          can drive worry-free. Apart from comprehensive car insurance,
          third-party only and own-damage only car insurance policies are also
          available. You can choose the policy type as per your needs.
        </span>
      </div>
    </div>
  );
};
export default CarInsurance;
