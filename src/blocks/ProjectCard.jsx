import React from 'react'
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from '@/components/ui/button'

function ProjectCard({ name, description, link, img }) {
    return (
        <Card
            id="project"
            className="flex flex-col md:flex-row items-center gap-4 md:gap-0 mb-8 md:mb-6 shadow-2xl rounded-xl overflow-hidden bg-slate-700 text-teal-50 max-w-5xl w-full mx-auto"
        >
            {/* Left Side: Text */}
            <CardHeader className="flex flex-col justify-between w-full md:w-1/2 px-6 py-6">
                <div>
                    <CardTitle className="text-2xl sm:text-3xl font-semibold mb-4">
                        {name}
                    </CardTitle>
                    <CardDescription className="text-base sm:text-lg text-teal-50 mb-6">
                        {description}
                    </CardDescription>
                </div>
                <CardAction>
                    <Button asChild>
                        <a href={link} target="_blank" rel="noopener noreferrer">View</a>
                    </Button>
                </CardAction>
            </CardHeader>

            {/* Right Side: Image */}
            <CardContent className="w-full md:w-1/2 flex items-center justify-center px-4 md:px-0 pb-6 md:pb-0">
                <img
                    src={img}
                    alt="project"
                    className="w-full h-64 md:h-72 lg:h-80 object-cover rounded-md"
                />
            </CardContent>
        </Card>
    )
}

export default ProjectCard
