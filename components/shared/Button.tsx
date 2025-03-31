import { PropsWithChildren, ReactNode } from "react";
// Example spinner icon using React Icons:
// npm install react-icons
import { FaSpinner } from "react-icons/fa";

interface ButtonProps {
  type?: "submit" | "button" | "reset";
  onClick?: () => void;
  colorScheme: "yellow" | "light" | "dark" | "white" | "red";
  children: ReactNode;
  disabled?: boolean;
  extraStyles?: string;
  handlePushToTalk?: () => void;
  // New props for loading state:
  loading?: boolean;
  /**
   * An optional className for your spinner (e.g. text color).
   * Defaults to 'text-black mr-2' so it appears clearly on any button color.
   */
  loadingIconClassName?: string;
}

const Button = ({
  type = "button",
  onClick,
  extraStyles,
  children,
  colorScheme,
  disabled = false,
  loading = false,
  loadingIconClassName,
  handlePushToTalk = () => {},
}: PropsWithChildren<ButtonProps>) => {
  const getColorSchemeStyles = (scheme: string) => {
    switch (scheme) {
      case "light":
        return {
          text: "text-[#767676]",
          bg: "bg-[#f6f6f6]",
          border: "",
          hover: "",
        };
      case "white":
        return {
          text: "text-[#0c0d00]",
          bg: "bg-white",
          border: "border border-[#eeeeee]",
          hover: "",
        };
      case "yellow":
        return {
          text: "text-[#0c0d00]",
          bg: "bg-elements-accent",
          border: "",
          hover: "",
        };
      case "red":
        return {
          text: "text-white",
          bg: "bg-[#e8340b]",
          border: "",
          hover: "",
        };
      default:
        return {
          text: "text-jkitt-neutral-50",
          bg: "bg-jkitt-neutral-500",
          border: "",
          hover: "hover:bg-jkitt-neutral-600",
        };
    }
  };

  const styles = getColorSchemeStyles(colorScheme);

  return (
    <button
      className={`max-w-md w-full h-[52px] text-sm px-3 py-4 rounded-[100px] justify-center items-center gap-3 flex
        ${styles.text} ${styles.bg} ${styles.border} ${styles.hover}
        transition-colors duration-300
        ${extraStyles}`}
      onClick={onClick}
      type={type}
      disabled={disabled || loading} // disabled if loading is true
    >
      {/* Show spinner if loading is true */}
      {loading && (
        <FaSpinner
          className={`animate-spin ${
            loadingIconClassName || "text-black mr-2"
          }`}
        />
      )}
      {children}
    </button>
  );
};

export default Button;
