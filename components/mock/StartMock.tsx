import DashboardLayout from "@/layouts/DashboardLayout";
import Button from "../shared/Button";

const StartMock = ({ handleOnclick }) => {
  return (
    <DashboardLayout navItemActive="mocks">
      <div className="w-full h-full bg-white flex items-center">
        <div className="  p-6  flex flex-col  items-center gap-8 max-w-md w-full mx-auto">
          <div className=" flex flex-col  items-center gap-6">
            <div className=" flex flex-col  items-start gap-4 w-full">
              <h3 className=" text-center w-full  text-[#0c0d00] text-[26px] font-bold ">
                Mocks
              </h3>
              <p className=" text-center  text-[#767676] text-sm font-medium  leading-tight">
                Simulate a real-world PLAB2 examination and challenge yourself
                with 16 stations non-stop.
              </p>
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
    </DashboardLayout>
  );
};

export default StartMock;
