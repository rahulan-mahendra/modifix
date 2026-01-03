import React from 'react';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className='py-4 mt-auto'>
            <div className='container-fluid px-4'>
                <div className='text-center small opacity-50'>
                    <span>&copy; {year} MODIFIX ADMIN. All rights reserved.</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
