const ImageGrid = ({ images }) => {
  return (
    <div className="p-6 bg-white   w-full max-w-md">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">Images</h2>
        <button className="text-gray-500">✕</button>
      </div>

      <p className="text-center text-gray-500 text-sm mt-1">
        Click to expand the images below.
      </p>

      {/* Image Grid */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {images.map((image, index) => (
          <div
            key={index}
            className={`bg-gray-200 rounded-lg ${
              index === 0 ? "col-span-1 row-span-2 h-40" : "h-20"
            }`}
          >
            {/* Placeholder for Image */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGrid;
