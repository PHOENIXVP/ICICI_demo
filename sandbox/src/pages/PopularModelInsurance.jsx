import { TempVariable } from "../constants/Tvar";

const PopularModelInsurance = () => {
  const popularModel = TempVariable.PopularModelInsurance;
  return (
    <>
      <div className="p-12 max-md:px-6 max-md:py-8 space-y-8 space-y-5 bg-[#00305B] text-white">
        <h2 className="text-center text-4xl max-md:text-2xl font-bold">
          Car Insurance for Popular Models in India{" "}
        </h2>
        <div className="grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-6 max-md-gap-3">
          {popularModel?.list?.map((pm, i) => (
            <div
              key={i}
              className="flex justify-between items-center text-base font-bold bg-white text-black p-4 max-md:p-3 rounded-xl gap-2"
            >
              <img src={pm.modelImg} alt="" />
              <h5>{pm.modelName}</h5>
            </div>
          ))}
        </div>
      </div>
      <div className="my-8 max-md:my-5 mx-auto flex justify-center w-[85%]">
        <div className="border border-[#ECE9E9] rounded-xl w-full overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="rounded-tl-xl text-start bg-[#E1E0D1] px-5 py-4 max-md:p-3 text-sm font-medium lh-1">
                  Product
                </th>
                <th className="text-start bg-[#E1E0D1] px-5 py-4 max-md:p-3 text-sm font-medium lh-1">
                  Product Code
                </th>
                <th className="rounded-tr-xl text-start bg-[#E1E0D1] px-5 py-4 max-md:p-3 text-sm font-medium lh-1">
                  UIN Code
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-5 py-4 max-md:p-3">
                  Private car package policy
                </td>
                <td className="px-5 py-4 max-md:p-3">3001</td>
                <td className="px-5 py-4 max-md:p-3">
                  IRDAN115RP0017V01200102
                </td>
              </tr>
              <tr>
                <td className="px-5 py-4 max-md:p-3 bg-[#F5F6F6]">
                  Stand-alone own damage private car package policy
                </td>
                <td className="px-5 py-4 max-md:p-3 bg-[#F5F6F6]">3001/O</td>
                <td className="px-5 py-4 max-md:p-3 bg-[#F5F6F6]">
                  IRDAN115RP0001V01201920
                </td>
              </tr>
              <tr>
                <td className="px-5 py-4 max-md:p-3">
                  Private car liability policy
                </td>
                <td className="px-5 py-4 max-md:p-3">3001/A</td>
                <td className="px-5 py-4 max-md:p-3">
                  IRDAN115RP0012V01200102
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
export default PopularModelInsurance;
