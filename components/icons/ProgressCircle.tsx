const InProgressCircle = () => {
  return (
    <svg
      width="14"
      height="15"
      viewBox="0 0 14 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14 7.5C14 11.366 10.866 14.5 7 14.5C3.13401 14.5 0 11.366 0 7.5C0 3.63401 3.13401 0.5 7 0.5C10.866 0.5 14 3.63401 14 7.5ZM1.75 7.5C1.75 10.3995 4.1005 12.75 7 12.75C9.8995 12.75 12.25 10.3995 12.25 7.5C12.25 4.6005 9.8995 2.25 7 2.25C4.1005 2.25 1.75 4.6005 1.75 7.5Z"
        fill="#EB7100"
        fillOpacity="0.1"
      />
      <path
        d="M7 1.375C7 0.891751 7.39327 0.494362 7.87275 0.554612C9.0395 0.701223 10.1556 1.14017 11.1145 1.83688C12.0734 2.53359 12.8358 3.45938 13.3358 4.52372C13.5412 4.96111 13.2848 5.45794 12.8252 5.60727C12.3656 5.7566 11.8782 5.50024 11.6547 5.07179C11.2812 4.35579 10.7456 3.73195 10.0859 3.25266C9.42618 2.77337 8.66736 2.45673 7.87098 2.32275C7.39443 2.24257 7 1.85825 7 1.375Z"
        fill="#EB7100"
      />
    </svg>
  );
};

export default InProgressCircle;

export const NotStartedEllipse = () => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="7.5"
        cy="7.5"
        r="6.15"
        stroke="#E5E5E5"
        strokeWidth="1.7"
        strokeDasharray="10 1.4"
      />
    </svg>
  );
};

export const CompletedCircle = () => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0.5" y="0.5" width="14" height="14" rx="7" fill="#00AA4B" />
      <path
        d="M4.38867 7.49999L6.58856 9.69987L10.9881 5.30008"
        stroke="white"
        strokeWidth="1.03704"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
