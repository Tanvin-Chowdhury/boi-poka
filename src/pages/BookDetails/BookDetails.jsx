import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDB } from '../../utility/addToDB';

const BookDetails = () => {

    const { id } = useParams();
    const bookId = parseInt(id);
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === bookId);

    const {
    bookName, author, category, review, tags, totalPages, publisher, yearOfPublishing, rating, image} = singleBook;

    const handleAsRead = id =>{
        addToStoreDB(id);
    }

  return (
    <div className="flex gap-12 mx-auto max-w-6xl py-10">

      {/* Left Image */}
      <div className="w-[525px] bg-gray-100 p-6 rounded-xl flex items-center justify-center">
        <img src={image} alt={bookName} className="w-[425px] rounded-md" />
      </div>

      {/* Right Info */}
      <div className="flex-1 space-y-4">
        <h1 className="text-4xl font-bold">{bookName}</h1>
        <p className="text-xl font-medium text-gray-700">By : {author}</p>
        <hr className="border-gray-300" />
        <p className="text-lg font-semibold text-gray-600">{category}</p>
        <hr className="border-gray-300" />

        <p className="text-lg font-semibold">
          Review :
          <span className="text-base font-normal text-gray-600"> {review}</span>
        </p>

        {/* Tags */}
        <div className="flex gap-2 items-center">
          <span className="font-semibold">Tag :</span>
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <hr className="border-gray-300" />

        {/* Details List */}
        <div className="space-y-2 text-gray-700 text-lg">
          <p>Number of Pages: <span className="font-medium">{totalPages}</span></p>
          <p>Publisher: <span className="font-medium">{publisher}</span></p>
          <p>Year of Publishing: <span className="font-medium">{yearOfPublishing}</span></p>
          <p>Rating: <span className="font-medium">{rating}</span></p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <button onClick={()=>handleAsRead(id)} className="px-6 py-2 rounded-lg border border-black font-semibold">
            Read
          </button>
          <button className="px-6 py-2 rounded-lg bg-[#50B1C9] text-white font-semibold hover:bg-[#3D899C]">
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;