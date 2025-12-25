import Image from 'next/image';
import React from 'react';

const Banner = () => {
    return (
        <div className='flex justify-between items-center'>
            <div className='flex-1 space-y-5 '>
            <h2 className='text-5xl font-bold leading-15'>Give a Best Care Giving Service To  <span className='text-primary'> Your Child & Older Person</span></h2>
            <p>Book Every Service With Up to 20% Discourt </p>
            <button className='btn btn-primary btn-outline'>Explore Services</button>
           </div>
           <div className='flex-1'>
            <Image alt='Book Every Service With Up to 20% Discourt' src={'/assets/pngegg.png'} width={500} height={400}></Image>
           </div>
        </div>
    );
};

export default Banner;