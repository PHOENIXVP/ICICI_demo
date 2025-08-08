const InsuranceCompair = () => {
  return (
    <>
      <div className="container mx-auto py-8 space-y-8">
        <h2 className="font-[Mulish] text-4xl max-md:text-2xl font-bold text-center">
          What are the different types of car insurance policies?{" "}
        </h2>
        <div className="max-w-[70%] max-md:max-w-[90%] mx-auto space-y-8">
          <div>
            <table className="table-auto">
              <thead>
                <tr>
                  <th className="bg-[#E1E0D1] p-5 max-md:p-4 rounded-tl-xl">
                    Comprehensive Car Insurance
                  </th>
                  <th className="bg-[#E1E0D1] p-5 max-md:p-4 rounded-tr-xl">
                    Third-Party Car Insurance
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                    Covers damages to your own car and third-party liabilities
                  </td>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                    Covers third-party liabilities only
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA]">
                    Provides complete protection for your car
                  </td>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA]">
                    Only covers legal liabilities
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                    May include add-ons like zero depreciation, roadside
                    assistance, etc.
                  </td>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                    Only includes mandatory third-party coverage as per law
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA]">
                    Higher premium as compared to third-party insurance
                  </td>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA]">
                    Lower premium as compared to comprehensive insurance
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                    Can be purchased online or offline
                  </td>
                  <td className="px-5 py-4 max-md:p-3 border border-[#EAEAEA] bg-[#F5F6F6]">
                    Mandatorily needs to be purchased before registering a car
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3">
            <p className="text-base font-normal font-[Mulish]">
              Comprehensive car insurance is a more comprehensive policy that
              covers not only third-party liabilities but also damage to your
              own vehicle. On the other hand, third-party car insurance only
              covers legal liabilities in case of an accident. Comprehensive car
              insurance also offers add-ons like zero depreciation and roadside
              assistance, whereas third-party insurance only includes mandatory
              coverage as per law.
            </p>
            <p className="text-base font-normal font-[Mulish]">
              Comprehensive car insurance has a higher premium as compared to
              third-party insurance, but it provides complete protection for
              your car. The choice between the two depends on your budget and
              the level of coverage you desire. You can easily buy car insurance
              online or offline, but third-party insurance is mandatory and
              needs to be purchased before registering a car.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default InsuranceCompair;
