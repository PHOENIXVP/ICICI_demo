import CarInsurance from "./CarInsurance";
import CarInsuranceBuyingGuide from "./CarInsuranceBuyingGuide";
import CarInsuranceFAQPage from "./CarInsuranceFAQPage";
import CarInsurancePremiumFactors from "./CarInsurancePremiumFactors";
import FAQ from "./FAQ";
import Hero from "./Hero";
import InsuranceAndPolicy from "./InsuranceAndPolicy";
import InsuranceCompair from "./InsuranceCompair";
import PolicyCoverageDetails from "./PolicyCoverageDetails";
import PopularModelInsurance from "./PopularModelInsurance";
import PopularSearches from "./PopularSearches";
import RatingsReviews from "./RatingsReviews";
import WhyLoveUS from "./WhyLoveUS";

const Home = () => {
  return (
    <>
      <Hero />
      <WhyLoveUS />
      <CarInsurance />
      <InsuranceAndPolicy />
      <InsuranceCompair />
      <FAQ />
      <PolicyCoverageDetails />
      <CarInsuranceBuyingGuide />
      <CarInsurancePremiumFactors />
      <CarInsuranceFAQPage />
      <RatingsReviews />
      <PopularSearches />
      <PopularModelInsurance />
    </>
  );
};
export default Home;
