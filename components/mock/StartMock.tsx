import DashboardLayout from "@/layouts/DashboardLayout";
import Button from "../shared/Button";

const StartMock = ({ handleOnclick }) => {
  return (
    <div className="w-full h-full max-[325px]:h-svh bg-white flex items-center">
      <div className="  p-6  flex flex-col  items-center gap-8 max-w-md w-full mx-auto">
        <div className=" flex flex-col  items-center gap-6">
          <div className=" flex flex-col  items-start gap-4 w-full">
            <h3 className=" text-center w-full  text-[#0c0d00] text-[26px] font-bold ">
              Mocks
            </h3>
            <p className=" text-center  text-[#767676] text-sm font-medium  leading-tight mb-4">
              Simulate a real-world PLAB2 examination and challenge yourself
              with 16 stations non-stop.
            </p>

            <div className="flex items-center justify-center flex-col gap-2 ">
              <h3>Some grand rules</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  - You must be ready to complete 16 mocks at once, no breaks.
                </li>
                <li>
                  - You cannot open another browser tab during your mock, if you
                  do, your mock will terminate immediately.
                </li>
                <li>
                  - Your time is always running, there is NO PAUSE in the mock.
                </li>
              </ul>
            </div>
          </div>
        </div>
        <Button
          colorScheme={"yellow"}
          extraStyles="font-bold leading-tight mx-auto"
          onClick={handleOnclick}
        >
          {"Okay, Got It"}
        </Button>
      </div>
    </div>
  );
};

export default StartMock;
