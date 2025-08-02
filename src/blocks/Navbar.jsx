import React, { useState } from 'react';
import "../index.css";
import { Link } from 'react-scroll';
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";



function Navbar() {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);


    const isActiveRoute = (route) => location.pathname === route;

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);






    };

    return (
        <div className="bg-slate-700 text-teal-50 shadow-2xl w-full sticky top-0">
            <div className="flex items-center justify-between px-6 py-4 h-20">

                <div className="text-2xl font-bold">Anshu.</div>


                <div className="hidden md:flex space-x-8 text-lg">
                    <RouterLink to="/" className={isActiveRoute("/") ? "text-yellow-400 font-semibold" : ""}>Home</RouterLink>
                    <RouterLink to="/about" className={isActiveRoute("/about") ? "text-yellow-400 font-semibold" : ""}>About</RouterLink>
                    <Link to="project" smooth={true} offset={50} duration={500} spy={true} activeClass="text-yellow-400 font-semibold">Project</Link>
                    <RouterLink to="/experience" className={isActiveRoute("/experience") ? "text-yellow-400 font-semibold" : ""}>Experience</RouterLink>
                    <Link to="contact" smooth={true} duration={500} spy={true} activeClass="text-yellow-400 font-semibold">Contact</Link>
                </div>


                <div className="md:hidden">
                    <button onClick={toggleMenu}>
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>


            {isMenuOpen && (
                <div className="flex flex-col items-center space-y-4 py-4 text-lg md:hidden bg-slate-800">
                    <RouterLink onClick={toggleMenu} to="/" className={isActiveRoute("/") ? "text-yellow-400 font-semibold" : ""}>Home</RouterLink>
                    <RouterLink onClick={toggleMenu} to="/about" className={isActiveRoute("/about") ? "text-yellow-400 font-semibold" : ""}>About</RouterLink>
                    <Link onClick={toggleMenu} to="project" smooth={true} offset={50} duration={500} spy={true} activeClass="text-yellow-400 font-semibold">Project</Link>
                    <RouterLink onClick={toggleMenu} to="/experience" className={isActiveRoute("/experience") ? "text-yellow-400 font-semibold" : ""}>Experience</RouterLink>
                    <Link onClick={toggleMenu} to="contact" smooth={true} duration={500} spy={true} activeClass="text-yellow-400 font-semibold">Contact</Link>
                </div>
            )}
        </div>
    );
}

export default Navbar;
