import React from "react";
import InsuranceForm from "../layout/InsuranceForm";
// import NewFlag from "./NewFlag";
import Car from "../assets/images/Car.png";
import m1 from "../assets/images/m1.png";
import m2 from "../assets/images/m2.png";
import m3 from "../assets/images/m3.png";

const features = [
  {
    title: (
      <>
        Doorstep Cashless Repairs<sup className="z-0">H</sup>
      </>
    ),
    // badge: <NewFlag />,
    icon: <img src={m1} alt="m1" className="text-accent" />,
  },
  {
    title: "₹15 lakh Personal Accident Cover",
    icon: <img src={m2} alt="m2" className="text-accent" />,
  },
  {
    title: "Drive less? Pay less with PAYD add-on",
    icon: <img src={m3} alt="m3" className="text-accent" />,
  },
];

const Hero = () => {
  return (
    <section>
      <div className="p-8 max-md:p-4">
        <div className="flex flex-row max-md:flex-col justify-between items-center gap-4">
          {/* Left content */}
          <div className="basis-2/3">
            <h1 className="text-5xl max-md:text-2xl font-[900] max-md:font-bold text-gray-900 mb-4">
              Car insurance
            </h1>
            <div className="flex max-sm:flex-col justify-between">
              <div className="space-y-6 flex-1/2">
                <div className="text-xl text-gray-700 space-y-4 max-md:space-y-3">
                  <span className="block">
                    Prices starting at just{" "}
                    <span className="font-semibold">₹2,094/yr</span>
                  </span>
                  <span className="text-[12px] text-gray-500 block">
                    This amount refers to the TP rates only
                    <div className="h-0.5 mt-2 bg-linear-to-r from-[#C9C9C9] to-white from-10% to-30%" />
                  </span>
                </div>

                <ul className="space-y-4 mt-6">
                  {features.map((f) => (
                    <li
                      key={f.title}
                      className="flex items-center gap-3 max-md:gap-2 text-sm bg-linear-to-r from-[#FFF2EB] to-white rounded-lg"
                    >
                      <div className="flex items-center gap-2">
                        <div className="p-3 max-md:p-2 rounded-full">
                          {f.icon}
                        </div>
                        <span className="font-semibold text-base font-[Mulish]">
                          {f.title}
                        </span>
                      </div>
                      {f.badge && <span className="">{f.badge}</span>}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mx-auto flex-1/2">
                <img src={Car} alt="Car" className="mx-auto " />
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="basis-1/3">
            <InsuranceForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
