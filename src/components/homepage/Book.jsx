import React from "react";
import { Star } from "lucide-react";
import { Link } from "react-router";

const Book = ({ book }) => {
  const {bookId, bookName, author, image, rating, category, tags} = book;
  return (
    <Link to={`/bookDetails/${bookId}`} className="card bg-base-100 shadow-xl rounded-2xl pt-5">
  <figure>
    <img className="w-40 h-60 p-5"
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <div className=" flex items-center gap-2">
    {tags.map((tag, index) => (<div key={index}  className="badge text-green-500 bg-green-100">{tag}</div>))}
    </div>
    <h2 className="card-title text-2xl">
     {bookName}
    </h2>
    <p className="font-semibold text-lg">By:{author}</p>
    
    <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-4">
      <div className="font-semibold">{category}</div>
      <div className="flex items-center gap-2">{rating}<Star size={16} className="text-gray-500"></Star> </div>
    </div>
  </div>
</Link>
  );
};

export default Book;
