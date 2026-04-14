import React, { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import WishList from "./WishList";

const ListedWishList = () => {
  const { wishList } = useContext(BookContext);

  if(wishList.length === 0){
    return <div className="h-[50vh] my-5 bg-gray-100 flex items-center justify-center">
        <h2 className="text-3xl font-bold">No wish list data found</h2>
    </div>
  }

  return (
    <div>
      {
        wishList.map((book, index) => <WishList key={index} book={book}></WishList>)
      }
    </div>
  );
};

export default ListedWishList;
