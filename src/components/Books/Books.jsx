import { useEffect, useState } from "react";
import Book from "../Book/Book";

const Books = () => {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        fetch('./booksData.json')
            .then(res => res.json())
            .then(data => setBooks(data));
    }, []);

    return (
        <section className="my-5 md:my-7">
            <h2 className="text-4xl font-bold text-center mb-10 font-serif">Books</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    books.map(book => <Book key={book.bookId} book={book} />)
                }
            </div>
        </section>
    );
};

export default Books;