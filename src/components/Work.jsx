import React from 'react'
import { projectData } from '../assets/assets'

const Work = () => {
  return (
    <div id='work' className='py-12'>
       <div className='max-w-7xl mx-auto px-6 py-6'>
        <div className='mb-12 sm:mb-16 text-center px-4 '>
            <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-slate-700 leading-tight'>
                Featured
                <span className='text-teal-600'>Projects</span>
            </h2>
            <p className='mt-3 text-base sm:text-lg md:text-xl text-slate-500 max-w-2xl mx-auto'>cutting-edge web applications built with modern technologies</p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-12'>
            {
                projectData.map((project, index)=>(
                    <div key={index} className='group rounded overflow-hidden hover:shadow-lg transition cursor-pointer border-gray-200 hover:-translate-y-1 duration-300'>
                          <div className='relative flex items-center justify-center'>
                            <img className='group-hover:opacity-100' src={project.image} alt="" />
                          </div>
                          <div className='p-6'>
                             <h3 className='text-xl font-bold mb-2'>{project.title}</h3>
                             <p className='text-slate-900 text-sm'>{project.description}</p>
                             <div className='flex flex-wrap gap-2 mt-6'>
                                {project.tech.map((language, index)=>(
                                    <span key={index} className='px-4 py-1 bg-gray-100 text-sm-xs font-semibold rounded-full'>{language}</span>
                                ))}
                             </div>
                          </div>
                    </div>
                ))
            }
        </div>
       </div>
    </div>
  )
}

export default Work