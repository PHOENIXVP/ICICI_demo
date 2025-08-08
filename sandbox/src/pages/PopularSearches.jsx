import Button from "../layout/Button";
import popularSearchesImg from "../assets/images/popularSearches.png";
import { TempVariable } from "../constants/Tvar";

const PopularSearches = () => {
  const popularSearchesList = TempVariable.PopularSearches.data;
  return (
    <>
      <div className="bg-[#F8F6F6] p-12 max-md:px-6 max-md:py-8">
        <div className="flex justify-between max-md:flex-col">
          <h2 className="md:hidden max-md:mb-3 block text-center text-4xl max-md:text-2xl font-bold">
            Popular Searches
          </h2>

          <div className="basis-1/4 flex justify-center items-center">
            <img src={popularSearchesImg} alt="" />
          </div>
          <div className="basis-2/3 space-y-6 max-md:space-y-3">
            <h2 className="md:block hidden text-4xl max-md:text-2xl font-bold">
              Popular Searches
            </h2>
            <p className="flex flex-wrap gap-1">
              {popularSearchesList.map((ps, i) => (
                <a
                  key={i}
                  className="text-xs font-medium px-3 py-2 bg-white rounded-full hover:bg-[#FFF2EB] hover:shadow"
                  href={`#${ps.link}`}
                >
                  {ps.title}
                </a>
              ))}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default PopularSearches;
