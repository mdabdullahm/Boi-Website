import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GrLocation } from "react-icons/gr";
import { AiOutlineUsergroupAdd } from "react-icons/ai";
import { MdOutlineFindInPage } from "react-icons/md";

const getStoredData = (key) => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
};

const ListedBooks = () => {
    const [activeTab, setActiveTab] = useState('read');
    const [displayBooks, setDisplayBooks] = useState([]);

    useEffect(() => {
        const books = getStoredData(activeTab);
        setDisplayBooks(books);
    }, [activeTab]);

    const handleTabChange = (tabName) => {
        setActiveTab(tabName);
    };

    const handleSort = (criteria) => {
        const sortedBooks = [...displayBooks].sort((a, b) => {
            if (criteria === 'rating' || criteria === 'totalPages' || criteria === 'yearOfPublishing') {
                return b[criteria] - a[criteria];
            }
            return 0;
        });
        setDisplayBooks(sortedBooks);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center bg-base-200 p-8 rounded-2xl">
                <h1 className="text-4xl font-bold">Books</h1>
            </div>

            <div className="text-center my-8">
                <details className="dropdown">
                    <summary className="m-1 btn bg-[#23BE0A] hover:bg-[#1e9d09] text-white px-8 text-lg">
                        Sort By
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </summary>
                    <ul className="p-2 shadow menu dropdown-content z-[1] bg-base-100 rounded-box w-52">
                        <li><a onClick={() => handleSort('rating')}>Rating</a></li>
                        <li><a onClick={() => handleSort('totalPages')}>Number of pages</a></li>
                        <li><a onClick={() => handleSort('yearOfPublishing')}>Publisher year</a></li>
                    </ul>
                </details>
            </div>

            <div role="tablist" className="tabs tabs-lifted">
                <a role="tab" onClick={() => handleTabChange('read')} className={`tab ${activeTab === 'read' ? 'tab-active' : ''}`}>Read Books</a>
                <a role="tab" onClick={() => handleTabChange('wishlist')} className={`tab ${activeTab === 'wishlist' ? 'tab-active' : ''}`}>Wishlist Books</a>
            </div>

            <div className="mt-8 space-y-6">
                {displayBooks.map(book => (
                    <div key={book.bookId} className="card lg:card-side bg-base-100 shadow-md border rounded-2xl p-6">
                        <figure className="lg:w-1/4 bg-base-200 rounded-2xl p-4">
                            <img src={book.image} alt="Book" className="max-h-52" />
                        </figure>
                        <div className="card-body lg:w-3/4 p-0 lg:pl-6">
                            <h2 className="card-title text-2xl font-bold">{book.bookName}</h2>
                            <p className="font-medium pb-2">By: {book.author}</p>
                            
                            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 my-2">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold">Tag:</span>
                                    {book.tags.map(tag => <span key={tag} className="text-[#23BE0A] bg-[#23BE0A0D] px-3 py-1 rounded-full">#{tag}</span>)}
                                </div>
                                <div className="flex items-center gap-2">
                                    <GrLocation/> Year of Publishing: {book.yearOfPublishing}
                                </div>
                            </div>
                            
                             <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 text-gray-600">
                                <div className="flex items-center gap-2">
                                    <AiOutlineUsergroupAdd /> Publisher: {book.publisher}
                                </div>
                                 <div className="flex items-center gap-2">
                                    <MdOutlineFindInPage /> Page {book.totalPages}
                                </div>
                            </div>

                            <div className="border-t my-4"></div>

                            <div className="flex flex-wrap items-center gap-4">
                                <span className="bg-[#328EFF26] text-[#328EFF] px-4 py-2 rounded-full">Category: {book.category}</span>
                                <span className="bg-[#FFAC3326] text-[#FFAC33] px-4 py-2 rounded-full">Rating: {book.rating}</span>
                                <Link to={`/book/${book.bookId}`} className="btn bg-[#23BE0A] hover:bg-[#1e9d09] text-white rounded-full">View Details</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ListedBooks;