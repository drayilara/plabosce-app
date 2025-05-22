import React from 'react';

interface FindingsButtonProps {
  onClick: () => void;
  Svg: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  findingsCount: number | string;
}

const FindingsButton: React.FC<FindingsButtonProps> = ({
  onClick,
  Svg,
  title,
  findingsCount,
}) => {
  return (
    <button
      onClick={onClick}
      className="
        xsm:min-w-[157.5px] w-full h-[41px] px-4
        flex items-center justify-between
        bg-gradient-to-br from-blue-50 to-white
        border border-gray-200 rounded-xl
        shadow-inner
        transition
        duration-200
        hover:from-blue-100 hover:to-white
        hover:shadow-lg
        focus:outline-none focus:ring-2 focus:ring-blue-300
      "
    >
      <div className="flex items-center gap-2">
        <Svg className="w-5 h-5 text-blue-500" />
        <span className="text-gray-900 text-xs font-medium leading-none">
          {title}
        </span>
      </div>
      <span className="text-gray-500 text-xs font-extrabold leading-none">
        {findingsCount}
      </span>
    </button>
  );
};

export default FindingsButton;
