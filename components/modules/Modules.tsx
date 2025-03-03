import { ModulesCancelIcon } from "../icons/CancelIcon";
import ModulesHeader from "./ModulesHeader";
import ModulesNav from "./ModulesNav";

const Modules = () => {
  return (
    <div className="h-svh p-6 pb-0 flex flex-col items-center max-w-5xl w-full ">
      <ModulesNav />
      <ModulesHeader />
    </div>
  );
};

export default Modules;
