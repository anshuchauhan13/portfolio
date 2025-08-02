import React from 'react'
import { Linkedin } from 'lucide-react'
import { Github } from 'lucide-react'
import { Mail } from 'lucide-react'

function Footer() {
    return (
        <div className='flex flex-row h-20 mt-10 justify-center space-x-3 text-slate-800'>
            <div> <Linkedin /></div>
            <div> <Github /></div>
            <div> <Mail /></div>
        </div>
    )
}

export default Footer