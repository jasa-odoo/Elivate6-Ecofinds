import React from "react";

export default function AddProduct() {
      useEffect(() => {
    // IMPORTANT: Replace 'YOUR_CLOUD_NAME' and 'YOUR_UPLOAD_PRESET' with your actual credentials.
    // You can find these in your Cloudinary Dashboard.
    const cloudName = 'YOUR_CLOUD_NAME';
    const uploadPreset = 'YOUR_UPLOAD_PRESET';

    if (window.cloudinary) {
      const createdWidget = window.cloudinary.createUploadWidget(
        {
          cloudName: cloudName,
          uploadPreset: uploadPreset,
          folder: "react-uploads", // Optional: specify a folder
          sources: ["local", "url", "camera"], // Optional: specify allowed upload sources
          clientAllowedFormats: ["png", "gif", "jpeg", "webp"], // Optional: allow specific file types
        },
        (error, result) => {
          if (!error && result && result.event === "success") {
            console.log('Done! Here is the image info: ', result.info);
            setImageUrl(result.info.secure_url);
          }
        }
      );
      setWidget(createdWidget);
    }
  }, []);



    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 relative">
          {/* Logo + Header */}
          <div className="flex justify-between items-center mb-4">
            <div className="text-gray-500 font-semibold">Logo</div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m13-9l2 9m-5-9v9"
                  />
                </svg>
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </div>
              <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-lg font-bold text-center mb-2">
            <span className="bg-pink-200 px-3 py-1 rounded-lg text-pink-900">
              Striped Kangaroo
            </span>
          </h1>
          <p className="text-center text-sm text-gray-500 mb-6">
            Add a new Product
          </p>

          {/* Form */}
          <div className="border rounded-xl p-4 space-y-4 bg-gray-50">
            <div className="flex justify-center">
              <button className="border-2 border-dashed border-gray-300 rounded-lg px-6 py-8 text-gray-400 hover:border-gray-400">
                Add product Image
              </button>
            </div>

            <div className="space-y-3 text-sm">
              {[
                "Product Title",
                "Product Category",
                "Product Description",
                "Price",
                "Quantity",
                "Condition",
                "Year of Manufacture (if applicable)",
                "Brand",
                "Model",
                "Dimensions (Length, Width, Height)",
                "Weight",
                "Material",
                "Color",
                "Original Packaging (Checkbox)",
                "Manual/Instructions Included (Checkbox)",
                "Working Condition Description",
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b pb-1 text-gray-700"
                >
                  <span>{item}</span>
                  <input
                    type="text"
                    className="w-1/2 border rounded-md px-2 py-1 text-sm"
                  />
                </div>
              ))}
            </div>
            <div>{/* image upload button */}</div>
          </div>

          {/* Add Item Button */}
          <div className="flex justify-center mt-6">
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-xl shadow-md">
              Add Item
            </button>
          </div>
        </div>
      </div>
    );
}
