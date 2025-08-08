import { GrLinkNext, GrLinkPrevious } from "react-icons/gr";
import { TempVariable } from "../constants/Tvar";
import rightDoubleQuotation from "../assets/images/RightDoubleQuotation.png";
import Slider from "react-slick";
import { FaStar } from "react-icons/fa";
import Button from "../layout/Button";

const RatingsReviews = () => {
  const ratingsReviews = TempVariable.RatingsReviews;
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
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
    responsive: [
      {
        breakpoint: 1024, // Screen width < 1024px
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          // centerMode: false,
          // centerPadding: "50px",
        },
      },
    ],
  };
  return (
    <>
      <div className="max-w-[80%] mx-auto py-8 space-y-8">
        <h2 className="text-center text-4xl max-md:text-2xl font-bold">
          Ratings and reviews
        </h2>
        <div>
          <div className="flex justify-center gap-2">
            <h3 className="flex text-3xl max-md:text-2xl gap-2">
              {ratingsReviews.average} <FaStar className="text-[#FAA61A]" />
            </h3>
            <span className="text-3xl max-md:text-2xl text-[#CBCDCE]">|</span>
            <h4 className="flex flex-col">
              Our customers have rated us
              <small>Based on {ratingsReviews.total} reviews</small>
            </h4>
          </div>
        </div>

        <div>
          <Slider {...settings} className="insurances">
            {ratingsReviews?.list?.map((rr, i) => (
              <div className="py-2 px-6 max-md:px-4" key={i}>
                <div className="flex justify-end">
                  <img src={rightDoubleQuotation} alt="rightDoubleQuotation" />
                </div>
                <div className="flex gap-4 max-md:gap-1">
                  <h3 className="text-lg font-bold">{rr.name}</h3>
                  <span className="border border-[#CBCDCE]"></span>
                  <span className="flex items-center gap-2">
                    {/* {rr.rating} */}
                    {Array.from({ length: 5 }).map((_, index) => {
                      const ratingValue = index + 1;
                      return (
                        <FaStar
                          key={index}
                          // size={14}
                          className={`star ${
                            ratingValue <= rr.rating
                              ? "text-[#FAA61A]"
                              : "text-[#CBCDCE]"
                          }`}
                        />
                      );
                    })}
                  </span>
                </div>
                <p className="text-base font-normal">{rr.review}</p>
              </div>
            ))}
          </Slider>
        </div>
        <div className="text-center my-8 max-md:my-3">
          <Button
            types="btn-link"
            href="#"
            variant="outline-primary"
            className="text-base font-bold py-3 px-6 inline-block"
          >
            Read all reviews
          </Button>
        </div>
      </div>
    </>
  );
};
export default RatingsReviews;
