import { DefaultCancelIcon } from "../icons/CancelIcon";

const ImageGrid = ({ images, handleCancel }) => {
  return (
    <div className="w-full h-svh justify-center flex p-6">
      <div className=" bg-white   w-full max-w-[700px]">
        {/* Header Section */}
        <div className="flex w-full justify-between">
          <div className="w-9 h-9"></div>
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-center text-[#0c0d00] text-lg font-bold">
              Images
            </h3>
            <p className="relative text-center justify-start text-[#767676] text-xs font-medium leading-none">
              Click to expand the images below.
            </p>
          </div>
          <button onClick={handleCancel}>
            <DefaultCancelIcon />
          </button>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 gap-4 mt-4 last:mb-6">
          {images.map((image, index) => (
            <div
              key={index}
              className={`bg-[#f6f6f6] rounded-2xl relative ${
                index % 3 === 0
                  ? "col-span-1 max-sm:row-span-2 h-[270px]"
                  : "h-[125px] sm:h-[270px]"
              }`}
            >
              <span></span>
              {/* Placeholder for Image */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageGrid;
