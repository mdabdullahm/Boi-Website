import { useLoaderData, useParams } from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';

const getStoredData = (key) => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
};

const saveData = (item, key) => {
    const storedData = getStoredData(key);
    const exists = storedData.find(d => d.bookId === item.bookId);
    if (exists) {
        toast.error(`You have already added this book to your ${key} list.`);
    } else {
        storedData.push(item);
        localStorage.setItem(key, JSON.stringify(storedData));
        toast.success(`Book added to your ${key} list!`);
    }
};

const BookDetails = () => {
    const books = useLoaderData();
    const { bookId } = useParams();
    const idInt = parseInt(bookId);
    const book = books.find(b => b.bookId === idInt);

    const handleRead = () => {
        saveData(book, 'read');
    }

    const handleWishlist = () => {
        const isRead = getStoredData('read').find(b => b.bookId === book.bookId);
        if (isRead) {
            toast.error("You have already read this book, can't add to wishlist.");
        } else {
            saveData(book, 'wishlist');
        }
    }

    const { image, bookName, author, category, review, tags, totalPages, publisher, yearOfPublishing, rating } = book;

    return (
        <div className="container mx-auto py-8">
             <Toaster />
            <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-2/5 flex justify-center items-center bg-base-200 rounded-2xl p-8 lg:p-12">
                    <img src={image} className="w-full max-w-xs md:max-w-sm rounded-lg" alt={`Cover of ${bookName}`} />
                </div>
                <div className="lg:w-3/5 space-y-4">
                    <h1 className="text-3xl lg:text-4xl font-bold font-serif">{bookName}</h1>
                    <p className="font-medium text-lg">By: {author}</p>
                    <div className="border-y border-gray-200 py-2 my-3 font-medium">{category}</div>
                    <p className="leading-relaxed"><span className="font-bold">Review:</span> {review}</p>
                    <div className="flex items-center gap-4 py-3 border-t border-gray-200">
                        <span className="font-bold">Tag</span>
                        {tags.map((tag, index) => (
                            <span key={index} className="text-[#23BE0A] bg-[#23BE0A0D] font-medium px-4 py-1 rounded-full">#{tag}</span>
                        ))}
                    </div>
                    <div>
                        <table className="w-full">
                            <tbody>
                                <tr className="border-b border-gray-100"><td className="text-gray-600 w-2/5 py-2">Number of Pages:</td><td className="font-semibold py-2">{totalPages}</td></tr>
                                <tr className="border-b border-gray-100"><td className="text-gray-600 py-2">Publisher:</td><td className="font-semibold py-2">{publisher}</td></tr>
                                <tr className="border-b border-gray-100"><td className="text-gray-600 py-2">Year of Publishing:</td><td className="font-semibold py-2">{yearOfPublishing}</td></tr>
                                <tr><td className="text-gray-600 py-2">Rating:</td><td className="font-semibold py-2">{rating}</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="flex gap-4 pt-4">
                        <button onClick={handleRead} className="btn btn-outline px-7">Read</button>
                        <button onClick={handleWishlist} className="btn bg-[#50B1C9] hover:bg-[#4397ad] text-white px-7">Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;