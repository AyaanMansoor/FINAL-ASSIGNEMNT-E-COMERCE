import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { postReq } from '../api/axios';

const AddBlog = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm(); // Destructure errors from formState
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await postReq('/blogs/addblog', data); // API call to add blog
      alert('Blog added successfully!');
      reset(); // Reset form fields
      navigate('/blog-listing');
    } catch (err) {
      console.error('Error adding blog:', err);
      alert('Failed to add blog!');
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Add New Blog</h1>
      <div className="d-flex justify-content-center">
        <div
          className="bg-white p-5 rounded shadow"
          style={{
            maxWidth: '500px',
            width: '100%',
            border: '1px solid #ddd',
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label">Title*</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter blog title"
                {...register('title', { required: 'Title is required' })}
              />
              {errors.title && (
                <small className="text-danger">{errors.title.message}</small>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Description*</label>
              <textarea
                className="form-control"
                placeholder="Enter blog description"
                rows="3"
                {...register('description', { required: 'Description is required' })}
              ></textarea>
              {errors.description && (
                <small className="text-danger">{errors.description.message}</small>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Image URL*</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter image URL"
                {...register('image', { required: 'Image URL is required' })}
              />
              {errors.image && (
                <small className="text-danger">{errors.image.message}</small>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Category*</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter blog category"
                {...register('category', { required: 'Category is required' })}
              />
              {errors.category && (
                <small className="text-danger">{errors.category.message}</small>
              )}
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100"
              style={{ backgroundColor: '#343a40' }}
            >
              Add Blog
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;
