import React, { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import Book from "../homepage/Book";
import ReadList from "./ReadList";



const ListedReadList = () => {
  const { readList } = useContext(BookContext);

  if(readList.length === 0){
    return <div className="h-[50vh] my-5 bg-gray-100 flex items-center justify-center">
        <h2 className="text-3xl font-bold">No read list data found</h2>
    </div>
  }

  return (
    <div>
      {
        readList.map((book, index) => <ReadList key={index} book={book}></ReadList>)
      }
    </div>
  );
};

export default ListedReadList;
