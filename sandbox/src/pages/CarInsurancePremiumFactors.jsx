const CarInsurancePremiumFactors = () => {
  return (
    <>
      <div className="container mx-auto py-9 px-2 max-md:p-4 space-y-7 max-md:space-y-5 font-[Mulish]">
        <h2 className="text-center text-4xl max-md:text-2xl font-bold">
          How is car insurance
        </h2>
        <div className="mx-auto grid grid-cols-2 max-md:grid-cols-1 gap-x-16 gap-y-6">
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-[#282828]">
              Your car insurance premium includes three major components:
            </h3>

            <div className="flex gap-6 max-md:gap-4">
              <span className="text-[#F26624] font-bold text-xl">1</span>
              <span className="text-base font-normal">
                Third-party liability premium - this is stipulated by the
                Insurance Regulatory and Development Authority of India (IRDAI),
                and it is directly proportional to your car&#8217;s cubic
                capacity.
                <span>
                  <table className="my-6">
                    <thead>
                      <tr>
                        <th className="text-start bg-[#E1E0D1] px-5 py-4 max-md:p-3 rounded-tl-xl text-sm font-medium lh-1">
                          Cubic capacity
                        </th>
                        <th className="text-start bg-[#E1E0D1] px-5 py-4 max-md:p-3 rounded-tr-xl text-sm font-medium lh-1">
                          Premium with effect from 1st June 2022 (Rs.)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                          Not exceeding 1000 cc
                        </td>
                        <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                          ₹2,094
                        </td>
                      </tr>
                      <tr>
                        <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA]">
                          Exceeding 1000 cc but not exceeding 1500 cc
                        </td>
                        <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA]">
                          ₹3,416
                        </td>
                      </tr>
                      <tr>
                        <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                          Exceeding 1500 cc
                        </td>
                        <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                          ₹7,897
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </span>
              </span>
            </div>
            <p className="flex gap-6 max-md:gap-4">
              <span className="text-[#F26624] font-bold text-xl">2</span>
              <span className="text-base font-normal">
                Own damage premium - this is calculated as IDV X [Tariff Rate] -
                [Discounts] + Add on Covers
              </span>
            </p>
            <p className="flex gap-6 max-md:gap-4">
              <span className="text-[#F26624] font-bold text-xl">3</span>
              <span className="text-base font-normal">
                Personal accident cover premium + Additional covers
              </span>
            </p>
          </div>

          <div className="space-y-5">
            <h3 className="font-bold text-lg text-[#282828]">
              Factors that affect these three components and your final car
              insurance price, include:
            </h3>
            <ul className="space-y-4 max-md:space-y-3">
              <li className="flex gap-2">
                <span>&#x279C;</span>
                <span>
                  <span className="font-">IDV</span> - IDV is the maximum amount
                  you can claim under your policy. The higher your car&#8217;s
                  market value, the higher your IDV and premium will be.
                </span>
              </li>
              <li className="flex gap-2">
                <span>&#x279C;</span>
                <span>
                  <span className="font-">Make and model</span> - Higher-end
                  models are insured at a higher price, simply because the cost
                  of repairs/replacement for such vehicle is higher.
                </span>
              </li>
              <li className="flex gap-2">
                <span>&#x279C;</span>
                <span>
                  <span className="font-">Fuel type</span> - Repairing
                  petrol-fuelled cars is cheaper than those that run on diesel
                  and CNG. As a result, they are also less expensive to insure.
                </span>
              </li>
              <li className="flex gap-2">
                <span>&#x279C;</span>
                <span>
                  <span className="font-">Year of manufacture</span> - Certain
                  new cars may be costly to cover since their spare parts may
                  not be available yet.
                </span>
              </li>
              <li className="flex gap-2">
                <span>&#x279C;</span>
                <span>
                  <span className="font-">Location</span> - Since urban areas
                  have denser traffic, there&#8217;s a greater probability of
                  accidental damages. Thus, your premium may vary depending on
                  your location.
                </span>
              </li>
              <li className="flex gap-2">
                <span>&#x279C;</span>
                <span>
                  <span className="font-">Claim history</span> - If you have
                  made no car insurance claims in the past year, you stand to
                  gain a No Claim Bonus on your premium.
                </span>
              </li>
              <li className="flex gap-2">
                <span>&#x279C;</span>
                <span>
                  <span className="font-">Add-ons</span> - A small additional
                  cost will be included in your premium for the add-ons you
                  pick.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
export default CarInsurancePremiumFactors;
