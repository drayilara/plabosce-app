import { PropsWithChildren, ReactNode } from "react";

interface ButtonProps {
  type?: "submit" | "button" | "reset";
  onClick?: () => void;
  colorScheme:
    | "yellow"
    | "light"
    | "dark"
    | "gray"
    | "disabled"
    | "transparent"
    | "white"
    | "mobile-light";
  children: ReactNode;
  disabled?: boolean;
  extraStyles?: string;
}

const Button = ({
  type = "button",
  onClick,
  extraStyles,
  children,
  colorScheme,

  disabled = false,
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

        return {
          text: "text-jkitt-dark-300",
          bg: "bg-jkitt-neutral-300",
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
      className={`max-w-md w-full h-[52px]  text-sm px-3 py-4  rounded-[100px]  justify-center items-center gap-3 flex ${styles.text} ${styles.bg} ${styles.border} ${styles.hover} transition-colors duration-300 ${extraStyles}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
