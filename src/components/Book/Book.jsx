import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const Book = ({ book }) => {
    const { bookId, image, tags, bookName, author, category, rating } = book;

    return (
        <Link to={`/book/${bookId}`} className="card card-compact bg-base-100 p-6 border border-gray-200 rounded-2xl flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
             <figure className="bg-gray-100 rounded-2xl flex items-center justify-center p-4">
                <img
                    src={image}
                    alt={`Cover of ${bookName}`}
                    className="h-48 w-auto object-contain"
                />
            </figure>
            <div className="card-body mt-4 p-0 flex flex-col flex-grow">
                <div>
                    <div className="flex flex-wrap gap-3 mb-4">
                        {tags.map((tag, index) => (
                            <div key={index} className="text-[#23BE0A] bg-[#23BE0A0D] font-medium px-4 py-1 rounded-full">
                                {tag}
                            </div>
                        ))}
                    </div>
                    <h2 className="card-title text-2xl font-bold font-serif">{bookName}</h2>
                    <p className="font-medium text-base-content/80">By: {author}</p>
                </div>
                <div className="mt-auto pt-4">
                    <div className="border-t border-dashed my-2"></div>
                    <div className="card-actions justify-between items-center">
                        <span className="font-medium text-base-content/80">{category}</span>
                        <div className="flex items-center gap-2 text-lg">
                            <span>{rating}</span>
                            <FaRegStar />
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};
export default Book;