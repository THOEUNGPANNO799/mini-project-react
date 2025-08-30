import React, { useContext, useEffect, useState } from 'react';
import { BiCart, BiSearch, BiUser } from 'react-icons/bi';
import { MdCancel } from 'react-icons/md';
import './Navbar.css';
import { ShopContext } from '../ShopContext/ShopContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const { searchProduct, setHeroVisible, itemAmount } = useContext(ShopContext);
    const [query, setQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                if (window.scrollY > 100) {
                    navbar.classList.add('active');
                } else {
                    navbar.classList.remove('active');
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);
        searchProduct(value);
    };

    const clearSearch = () => {
        setQuery('');
        searchProduct('');
    };

    const handleInputClick = () => setHeroVisible(false);

    const handleCancelClick = () => setHeroVisible(true);

    return (
        <div className="navbar">
            <div className="logo">
                <h2>LOGO HERE</h2>
            </div>
            <div className="search">
                <BiSearch className="search_icon" />
                <input
                    type="text"
                    value={query}
                    onChange={handleSearch}
                    onClick={handleInputClick}
                    placeholder="Search for products..."
                />
                {query && <MdCancel onClick={clearSearch} className="cancel" />}
            </div>
            <div className="nav_icon_wrapper">
                <Link to="/cart">
                    <div className="nav_cart">
                        <BiCart className="nav_icon" />
                        <p className="nav_cart_amount">{itemAmount}</p>
                    </div>
                </Link>
                <BiUser className="nav_icon" />
            </div>
        </div>
    );
};

export default Navbar;
