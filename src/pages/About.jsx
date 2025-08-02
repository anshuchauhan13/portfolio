import React from 'react'
import Navbar from '@/blocks/Navbar';

function About() {
    return (
        <div className="min-h-screen bg-teal-50">
            <Navbar />
            <div className="flex flex-col-reverse lg:flex-row justify-between items-center px-6 py-10 gap-10 lg:gap-0">

                {/* Text Section */}
                <div className="w-full lg:w-2/3 flex flex-col justify-center">
                    <h1 className="font-mono text-3xl md:text-5xl lg:text-7xl text-slate-700 mb-4 lg:mb-6">
                        About me
                    </h1>
                    <p className="text-base sm:text-lg lg:text-xl text-gray-800 leading-relaxed">
                        A passionate Software Engineer skilled in building scalable web applications and efficient backend systems.
                        Experienced with modern technologies like React, Node.js, and .NET to deliver high-quality solutions.
                        Focused on clean code, problem-solving, and continuous learning to drive innovation.
                    </p>

                    <a
                        href="/PAN card.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-slate-700 hover:bg-teal-700 text-white font-semibold py-2 px-6 mt-6 w-fit rounded-lg shadow-md transition duration-300"
                    >
                        View Resume
                    </a>
                </div>

                {/* Image Section */}
                <div className="w-full lg:w-1/3 flex justify-center">
                    <img
                        src="./photo.jpg"
                        alt="Profile"
                        className="w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 lg:w-72 lg:h-72 rounded-full object-cover shadow-lg"
                    />
                </div>
            </div>
        </div>
    )
}

export default About;
