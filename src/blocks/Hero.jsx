import React from 'react'
import { Button } from "@/components/ui/button"
import { TypewriterEffect } from '@/components/ui/typewriter-effect'

function Hero() {
    const words = [
        { text: "Hello" },
        { text: "," },
        { text: "My" },
        { text: "Name" },
        { text: "is" },
        { text: "Anshu." }
    ];

    return (
        <div className="flex flex-col-reverse lg:flex-row  lg:mt-8 justify-between items-center bg-teal-50 w-full px-6 py-12 gap-8 overflow-hidden">

            <div className="w-full lg:w-2/3 space-y-8">
                <div className="space-y-3 text-center lg:text-start">
                    <h3 className="font-medium text-lg sm:text-xl md:text-2xl text-slate-700">
                        SOFTWARE ENGINEER
                    </h3>

                    <h2 className="font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl flex flex-row mt-2 justify-center lg:justify-start">
                        <TypewriterEffect words={words} />
                    </h2>

                    <p className="text-sm sm:text-base mt-2 text-slate-700">
                        I'm a passionate Software Engineer with a strong foundation in full-stack development.
                        I specialize in building robust web applications using technologies like React, Node.js, TypeScript.
                    </p>
                </div>

                <div className="flex flex-wrap gap-4 mt-6 justify-center lg:justify-start">
                    <a href="https://github.com/anshuchauhan13" target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="bg-slate-700 hover:bg-teal-800 text-amber-100">
                            Github
                        </Button>
                    </a>
                    <a href="https://www.linkedin.com/in/anshuchauhan1/" target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="bg-slate-700 hover:bg-teal-800 text-amber-100">
                            LinkedIn
                        </Button>
                    </a>
                </div>
            </div>


            <div className="w-full lg:w-1/3 flex justify-center">
                <img
                    src="./photo.jpg"
                    alt="Profile"
                    className="lg:w-80 lg:h-80 w-40 h-40 md:w-72 md:h-72 rounded-full object-cover shadow-lg "
                />
            </div>
        </div>
    )
}

export default Hero;
