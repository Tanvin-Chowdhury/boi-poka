import React from 'react';

const ListedPage = ({ singleBook }) => {
    const { bookName, author, image, tags, publisher, totalPages, category, rating } = singleBook;

    return (
        <div className="border rounded-xl p-6 flex gap-6 shadow-sm hover:shadow-md transition">
            <img src={image} alt={bookName} className="w-28 h-40 rounded-md object-cover" />

            <div className="space-y-3 flex-1">
                <h2 className="text-xl font-bold">{bookName}</h2>
                <p className="text-gray-600">By : {author}</p>

                <div className="flex gap-2 text-sm">
                    {tags.map(tag => (
                        <span key={tag} className="bg-green-100 text-green-600 px-2 py-1 rounded-md">
                            #{tag}
                        </span>
                    ))}
                </div>

                <p className="text-gray-500 text-sm flex items-center gap-2">
                    📚 Publisher: {publisher} | 📄 Page: {totalPages}
                </p>

                <div className="flex justify-baseline items-center pt-3">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-xl text-sm">
                        Category: {category}
                    </span>

                    <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-xl text-sm">
                        Rating: {rating}
                    </span>

                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ListedPage;
