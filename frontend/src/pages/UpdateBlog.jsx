import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { putReq } from '../api/axios';

const UpdateBlog = () => {
  const { id } = useParams(); // Get blog id from URL
  const { register, handleSubmit, reset, formState: { errors }, } = useForm();
  const navigate = useNavigate();


  const onSubmit = async (data) => {
    try {
      await putReq(`/updateblog/${id}`, data); // API call to update blog
      alert('Blog updated successfully!');
      navigate('/blog-listing'); // Redirect to home page
    } catch (err) {
      console.error('Error updating blog:', err);
      alert('Failed to update blog!');
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Update Blog</h1>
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
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter blog title"
                {...register('title')}
              />
              {errors.title && (
                <small className="text-danger">{errors.title.message}</small>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                placeholder="Enter blog description"
                rows="3"
                {...register('description')}
              ></textarea>
              {errors.description && (
                <small className="text-danger">{errors.description.message}</small>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Image URL</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter image URL"
                {...register('image')}
              />
              {errors.image && (
                <small className="text-danger">{errors.image.message}</small>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter blog category"
                {...register('category')}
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
              Update Blog
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateBlog;
