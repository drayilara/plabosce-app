const SplashScreen = ({ background = "bg-brand-pry" }) => {
  return (
    <div className={`h-svh  flex items-center justify-center ${background}`}>
      <div className="w-[56px] h-[56px] bg-elements-accent rounded-full"></div>
    </div>
  );
};

export default SplashScreen;
