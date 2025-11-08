import React, { use } from 'react';
import {FaStarHalfAlt} from "react-icons/fa";
import { Link, NavLink } from 'react-router';

const Book = ({singleBook}) => {
    // const data = use(bookPromise);
    // console.log(data);

    const {bookName, author, bookId, image, rating, category, tags, publisher, yearOfPublishing} = singleBook
    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div>
                <div className="card bg-base-100 w-96 shadow-sm border rounded-xl p-6">
                <figure className='p-3 bg-gray-100'>
                    <img 
                    className='h-[166px]'
                    src={image}
                    alt="Shoes" />
                </figure>
                <div className="card-body">
                    <div className='flex gap-[10px]'>
                        {
                            tags.map(tag => <button className='rounded-4xl btn bg-[rgba(35,190,10,0.05)] text-[#23BE0A] font-medium text-[16xp]'>{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title text-[22px] font-bold mt-[16px] mb-[16px]">
                    {author}
                        <div className='badge badge-secondary'>{yearOfPublishing}</div>
                    </h2>
                    <p className='text-lg font-medium'>By: {publisher}</p>
                    <div className='border-t-1 border-dashed'></div>
                    <div className="card-actions justify-between mt-[40px]">
                        <div className="badge badge-outline">{category}</div>
                        <div className="badge badge-outline">{rating}<FaStarHalfAlt/> </div>
                    </div>
                </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;