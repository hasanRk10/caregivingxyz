import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Logo = () => {
    return (
        <Link href={'/'}>
            <Image alt='logo-caregiving' src={'/assets/logo (2).png'} width={90} height={100}/>
        
        </Link>
    );
};

export default Logo;