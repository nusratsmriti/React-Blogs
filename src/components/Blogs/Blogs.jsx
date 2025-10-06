import React, { useEffect, useState } from 'react'
import Blog from '../Blog/Blog';

export default function Blogs({ handleBookMark, handleMarkAsRead }) {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);
  
  return (
    <div>
      <h1>Total: {blogs.length}</h1>
      <div className="allBlogs  grid grid-cols-2 gap-3">
        {blogs.map((blog) => (
          <Blog
            blog={blog}
            handleBookMark={handleBookMark}
            handleMarkAsRead={handleMarkAsRead}
            key={blog.id}
          ></Blog>
        ))}
      </div>
    </div>
  );
}
