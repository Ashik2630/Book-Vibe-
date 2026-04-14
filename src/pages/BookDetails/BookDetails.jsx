import React, { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../context/BookContext";

const BookDetails = () => {
  const { bookId: booksParamsId } = useParams();

  const books = useLoaderData();

  const expectedBook = books.find(
    (book) => book.bookId === Number(booksParamsId),
  );

  const {handleMarkAsRead, handleWishList} = useContext(BookContext);

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = expectedBook;

  return (
    <div className="grid md:grid-cols-2 bg-base-100 shadow-sm container mx-auto my-10">
      <figure className="flex items-center justify-center bg-gray-100 rounded-xl">
        <img className="h-100" src={image} alt="Album" />
      </figure>
      <div className="card-body flex justify-between">
        <h2 className="card-title text-2xl">{bookName}</h2>
        <h2 className="card-title">By:{author}</h2>
        <p className="py-2 border-y border-gray-300">{category}</p>
        <p>Review{review}</p>
        <div className=" flex items-center gap-2">
          {tags.map((tag, index) => (
            <div key={index} className="badge text-green-500 bg-green-100">
              {tag}
            </div>
          ))}
        </div>
        <div>
            <span>Number of Pages:</span> <span className="font-bold">{totalPages}</span>
        </div>
        <div>
            <span>Publisher:</span> <span className="font-bold">{publisher}</span>
        </div>
        <div>
            <span>Year of Publishing:</span> <span className="font-bold">{yearOfPublishing}</span>
        </div>
        <div>
            <span>Rating:</span> <span className="font-bold">{rating}</span>
        </div>
        
        <div className="card-actions ">
          <button className="btn " 
          onClick={() => handleMarkAsRead(expectedBook)}>Mark as Read</button>
          <button className="btn bg-[#50B1C9] text-white"
          onClick={() => handleWishList(expectedBook)}>Add to Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
