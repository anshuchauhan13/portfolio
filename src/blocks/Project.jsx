import React from 'react'
import ProjectCard from './ProjectCard'

const card = [
    {
        name: "Real Time Chat Application",
        description:
            "A web-based messaging platform enabling users to communicate instantly using WebSockets. Features include live chat, user authentication, and a responsive UI.",
        link: "https://example.com/chat-app",
        img: "/messenger.jpg",
    },
    {
        name: "E-Commerce Website",
        description:
            "An online shopping platform with product listings, a cart system, and secure checkout. Built with modern UI/UX and supports real-time inventory updates.",
        link: "https://example.com/ecommerce",
        img: "/commerce.jpg",
    },
    {
        name: "Book Recommendation System",
        description:
            "A smart recommendation engine that suggests books based on user preferences and reading history. Implements collaborative filtering and content-based algorithms.",
        link: "https://example.com/book-recommendation",
        img: "/books.jpg",
    },
]

function Project() {
    return (
        <div className="w-full flex flex-col items-center mt-10 px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Projects</h2>

            <div className="w-full max-w-6xl space-y-10">
                {card.map((project, index) => (
                    <ProjectCard
                        key={index}
                        name={project.name}
                        description={project.description}
                        img={project.img}
                        link={project.link}
                    />
                ))}
            </div>
        </div>
    )
}

export default Project
