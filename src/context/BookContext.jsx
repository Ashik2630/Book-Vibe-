import { createContext, useState } from "react";
import { toast } from "react-toastify";

// eslint-disable-next-line react-refresh/only-export-components
export  const BookContext = createContext();
const BookProvider = ({ children }) => {

  const [storedBook, setStoredBook] = useState([]);
  const [wishList, setWishList] = useState([]);

  const handleMarkAsRead = (currentBook) => {
    const isExistBook = storedBook.find(
      (book) => book.bookId === currentBook.bookId,
    );

    if (isExistBook) {
      toast.error("The Book is already exist");
    } else {
      setStoredBook([...storedBook, currentBook]);
      toast.success(`${currentBook.bookName} is added to read list`)
    }
  };

  const handleWishList = (currentBook) => {

    const isExistInReadList = storedBook.find((book) => 
        book.bookId  === currentBook.bookId
    );

    if(isExistInReadList){
        toast.error("This book is already in read list");
        return;
    }


    const isExistBook = wishList.find(
      (book) => book.bookId === currentBook.bookId,
    );

    if (isExistBook) {
      toast.error("The Book is already exist");
    } else {
      setWishList([...storedBook, currentBook]);
      toast.success(`${currentBook.bookName} is added to wish list`)
    }
  };

  const data = {
    storedBook,
    setStoredBook,
    handleMarkAsRead,
    wishList,
    setWishList,
    handleWishList
  }

  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;
