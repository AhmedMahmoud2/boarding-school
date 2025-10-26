
import React, { useState } from 'react';

const Logo = () => (
    <div className="flex items-center space-x-2">
        {/* Placeholder for logo.png */}
        <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        </div>
        <span className="text-xl font-bold text-brand-blue">BECON-UK TIO PROJECT</span>
    </div>
);

const NavLinks: React.FC<{ onLinkClick?: () => void }> = ({ onLinkClick }) => {
    const links = [
        { name: 'About', href: '#about' },
        { name: 'Why It Matters', href: '#why-matters' },
        { name: 'Take Part', href: '#take-part' },
        { name: 'Join Us', href: '#join-us' }
    ];

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        if (onLinkClick) onLinkClick();
    };

    return (
        <>
            {links.map(link => (
                <a key={link.name} href={link.href} onClick={(e) => handleClick(e, link.href)} className="text-gray-600 hover:text-brand-blue font-semibold transition duration-300 block py-2 md:py-0">
                    {link.name}
                </a>
            ))}
        </>
    );
};


const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <Logo />
                <nav className="hidden md:flex space-x-8">
                    <NavLinks />
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                        </svg>
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden px-6 pt-2 pb-4 border-t border-gray-200">
                    <nav className="flex flex-col space-y-2">
                        <NavLinks onLinkClick={() => setIsOpen(false)} />
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
