import React from 'react';
import bookImage from '../../assets/pngwing 1.png'

const Banner = () => {
    return (
        <div className='flex justify-around items-center p-16 w-full bg-[rgba(19,19,19,0.05)] rounded-3xl'>
            <div>
                <h1 className='text-[56px] font-bold'>Books to freshen up your bookshelf</h1>
                <button className='btn bg-[#23BE0A] mt-12 text-white p-6'>View The List</button>
            </div>
            <div>
                <img src={bookImage} alt="" />
            </div>
        </div>
    );
};

export default Banner;