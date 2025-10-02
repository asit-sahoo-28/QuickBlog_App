
import React from 'react'
import { useNavigate } from 'react-router-dom'

// Optional: a small function to strip HTML tags
const stripHtml = (html) => {
  const tmp = document.createElement("DIV")
  tmp.innerHTML = html
  return tmp.textContent || tmp.innerText || ""
}

const BlogCard = ({ blog }) => {
  const { title, description, category, image, _id } = blog
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/blog/${_id}`)}
      className='w-full rounded-lg overflow-hidden shadow hover:scale-105 hover:shadow-primary/25 duration-300 cursor-pointer'
    >
      <img src={image} alt={title} className='aspect-video w-full object-cover' />

      <button
        className="ml-5 mt-4 px-4 py-1 text-xs font-semibold rounded-lg 
             bg-gradient-to-br from-blue-500 to-indigo-600 
             text-white shadow-lg hover:shadow-xl 
             active:translate-y-1 active:shadow-md 
             transform transition-all duration-200"
      >
        {category}
      </button>



      <div className='p-5'>
        <h5 className='mb-2 font-medium text-gray-900'>{title}</h5>
        <p className='mb-3 text-xs text-gray-600'>
          {description ? stripHtml(description).slice(0, 80) + "..." : ""}
        </p>
      </div>
    </div>
  )
}

export default BlogCard
