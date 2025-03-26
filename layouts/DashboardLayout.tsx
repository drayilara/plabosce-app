import NavBar from "@/components/shared/NavBar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="h-svh flex  bg-[#E5E5E5] dashboard-layout">
      <div className="flex-grow overflow-y-scroll scrollbar-hide ">
        {children}
      </div>

      <NavBar />
    </div>
  );
};

export default DashboardLayout;
