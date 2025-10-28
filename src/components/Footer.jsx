import React from 'react'
import GithubIcon from "../icons/GithubIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import FacebookIcon from "../icons/FacebookIcon";
const Footer = () => {
  return (
    <div className='py-12 border-t border-zinc-200'>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='flex flex-col md:flex-row items-center justify-between'>
              <div className='mb-6 md:mb-0'>
                <span className='uppercase text-2xl font-bold'>Tafzeel-Ahmad</span>
              </div>
              <div className='flex space-x-6 mb-6 md:mb-0'>
                <a href="#" className='text-teal-800 hover:text-teal-900 transition'></a>
              </div>
              <div>
               <p className="text-sm">© {new Date().getFullYear()} Tafzeel Ahmad</p>
              </div>
               <div className="flex items-center gap-4">
          <a
            href="https://github.com/ahmadtafzeel65"
            target="_blank"
            rel="noopener noreferrer"
            className="className='text-teal-800 hover:text-teal-900 transition'"
            aria-label="GitHub"
          >
            <GithubIcon className="w-6 h-6" />
          </a>

          <a
            href="https://www.linkedin.com/in/tafzeel-ahmad-105114380/"
            target="_blank"
            rel="noopener noreferrer"
            className="className='text-teal-800 hover:text-teal-900 transition'"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-6 h-6" />
          </a>

          <a
            href="https://facebook.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="className='text-teal-800 hover:text-teal-900 transition'"
            aria-label="Facebook"
          >
            <FacebookIcon className="w-6 h-6" />
          </a>
        </div>
            </div>
        </div>
    </div>
  )
}

export default Footer