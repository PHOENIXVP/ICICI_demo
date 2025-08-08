import Input from "../components/reusable/Input";
import Button from "./Button";

const InsuranceForm = () => {
  return (
    <>
      <form className="border border-gray-200 rounded-lg shadow p-7 max-md:p-4 gap-y-6 max-md:gap-y-3 flex flex-col">
        <Input
          id="carRegistrationNo"
          name="carRegistrationNo"
          placeholder="Car registration no."
        />
        <Input id="mobileNo" name="mobileNo" placeholder="Mobile no." />
        <Input id="email" name="email" placeholder="Email" />
        <Button type="submit" className="rounded py-3 px-3">
          Get quote
        </Button>
        <div>
          <a
            href=""
            className="text-[#EC6625] hover:text-blue-600 text-sm underline font-bold font-[Mulish]"
          >
            Retrieve quote
          </a>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="tAc"
            name="tAc"
            className="me-1.5 accent-[#EC6608] h-[15px] w-[15px]"
          />

          <label htmlFor="tAc" className="text-sm font-normal">
            I agree to the&nbsp;
            <a
              href="#t&c"
              className="underline text-black ease-in-out duration-150 hover:text-blue-600"
            >
              terms and conditions
            </a>
          </label>
        </div>
      </form>
      <div className="px-4 text-center">
        <div className="bg-[#FFF2EB] p-3 font-[Mulish]">
          <a
            href="#policy"
            className="underline text-[#EC6625] ease-in-out duration-150 hover:text-blue-600 text-sm font-bold"
          >
            Renew your ICICI Lombard policy
          </a>
        </div>
      </div>
    </>
  );
};
export default InsuranceForm;
