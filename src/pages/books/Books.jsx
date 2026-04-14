import React, { useContext } from 'react';
import { BookContext } from '../../context/BookContext';

const Books = () => {

    const {storedBook, wishList} = useContext(BookContext);
    console.log(storedBook, wishList, 'BookContext bookContext ')

    return (
        <div className='container mx-auto'>
             Read List: {storedBook.length} <br />
             Wish List: {wishList.length}
        </div>
    );
};

export default Books;