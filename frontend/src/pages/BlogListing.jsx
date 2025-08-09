import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getReq } from '../api/axios';

const BlogListing = () => {
  const [blogs, setBlogs] = useState([]);
  
  const getAllBlogs = async() => {
    const blogListing = await getReq('/blogs/getblogs');
    console.log(blogListing.data);
    setBlogs(blogListing.data);
  };

  useEffect(() => {
    getAllBlogs();
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Blog Listings</h1>

      {blogs.length === 0 ? (
        <p>No blogs available</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {blogs.map((blog) => (
            <div key={blog._id} className="col mb-4">
              <div className="card h-100 w-70">
                <img src={blog.image} alt={blog.title} className="card-img-top" />
                <div className="card-body d-flex flex-column text-center">
                  <h5 className="card-title">{blog.title}</h5>
                  <p className="card-text">{blog.description.substring(0, 100)}...</p>
                  <Link to={`/blog/${blog._id}`} className="btn btn-primary mt-auto">Read More</Link>
                  <Link to={`/editblog/${blog._id}`} className="btn mt-3" style={{backgroundColor:'#2c3e50',width:'50%',margin:'auto',color:'#fff'}}>Edit Blog</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogListing;
