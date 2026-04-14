import React from "react";

const ReadList = ({ book }) => {
  const {
    bookName,
    author,
    image,
    rating,
    category,
    publisher,
    totalPages,
    tags,
    yearOfPublishing,
  } = book;
  return (
    <div className=" mx-auto bg-gray-100 rounded-2xl p-6 flex gap-6 items-center shadow my-4">
      {/* Book Image */}
      <div className="w-32 h-44 bg-gray-200 rounded-lg flex items-center justify-center">
        <img src={image} alt="Book" className="rounded-md" />
      </div>

      {/* Book Details */}
      <div className="flex-1 space-y-3">
        <h2 className="text-2xl font-bold text-gray-800">{bookName}</h2>

        <p className="text-gray-600 text-sm">
          By : <span className="font-medium">{author}</span>
        </p>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold">
            <div className=" flex items-center gap-2">
              {tags.map((tag, index) => (
                <div key={index} className="badge text-green-500 bg-green-100">
                  {tag}
                </div>
              ))}
            </div>
          </span>
          <span className="flex items-center gap-1 text-gray-500">
            📍 Year of Publishing: {yearOfPublishing}
          </span>
        </div>

        {/* Publisher + Pages */}
        <div className="flex gap-6 text-gray-500 text-sm">
          <span>📚 Publisher: {publisher}</span>
          <span>📄 Page {totalPages}</span>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4 pt-2">
          <button className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm">
            Category: {category}
          </button>

          <button className="bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm">
            Rating: {rating}
          </button>

          <button className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReadList;
