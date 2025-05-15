import Button from "@/components/shared/Button";

const LoginWithGoogle = ({signInWithGoogle}) => {
  return (
    <Button colorScheme="yellow" onClick={signInWithGoogle}>
      <GoogleIcon />
      <span className="text-center  font-bold leading-tight">
        Continue with Google
      </span>
    </Button>
  );
};

export default LoginWithGoogle;

export const GoogleIcon = () => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_16_320)">
          <path
            d="M17.8245 9.20731C17.8245 8.59552 17.7749 7.98041 17.6691 7.37854H9.18001V10.8443H14.0413C13.8396 11.962 13.1914 12.9508 12.2423 13.5792V15.8279H15.1425C16.8456 14.2604 17.8245 11.9455 17.8245 9.20731Z"
            fill="#4285F4"
          />
          <path
            d="M9.18 18.0006C11.6073 18.0006 13.6544 17.2036 15.1458 15.8279L12.2456 13.5792C11.4387 14.1281 10.397 14.439 9.18331 14.439C6.83534 14.439 4.84452 12.8549 4.13021 10.7252H1.13737V13.0434C2.66521 16.0826 5.7771 18.0006 9.18 18.0006Z"
            fill="#34A853"
          />
          <path
            d="M4.12691 10.7252C3.74991 9.60745 3.74991 8.39709 4.12691 7.27933V4.96112H1.13738C-0.139118 7.5042 -0.139118 10.5003 1.13738 13.0434L4.12691 10.7252Z"
            fill="#FBBC04"
          />
          <path
            d="M9.18 3.56224C10.4631 3.5424 11.7032 4.02523 12.6325 4.9115L15.202 2.34196C13.575 0.814129 11.4155 -0.0258495 9.18 0.000606499C5.7771 0.000606499 2.66521 1.91867 1.13737 4.96111L4.1269 7.27931C4.83791 5.1463 6.83203 3.56224 9.18 3.56224Z"
            fill="#EA4335"
          />
        </g>
        <defs>
          <clipPath id="clip0_16_320">
            <rect width="18" height="18" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
};
