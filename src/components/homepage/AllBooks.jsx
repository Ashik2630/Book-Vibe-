import React, { use } from 'react';
import Book from './Book';

const booksPromise = fetch('/booksData.json').then((res) => res.json());

const AllBooks = () => {
    const books = use(booksPromise);
    return (
        <div className='my-12 container mx-auto'>
            <h2 className='font-bold text-3xl text-center mb-10'>Books</h2>
            <div className='grid md:grid-cols-3 gap-5'>
                {
                    books.map(book => <Book key={book.id} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default AllBooks;