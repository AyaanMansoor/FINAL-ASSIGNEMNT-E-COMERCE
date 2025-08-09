import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { postReq } from '../../api/axios';
import { useNavigate } from 'react-router-dom';

const Signupform = () => {
   const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await postReq('/auth/signup', data);
      console.log(response)
      navigate('/login')
    } catch (error) {
      alert(error.response?.data?.error || 'Signup failed!');
    }
  };

  return (
    <div
      className="container  form-container"
     
    >
      <h2 className="text-center">Signup</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="form-wrapper">
        <div className="">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && <small className="text-danger">{errors.name.message}</small>}
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email && <small className="text-danger">{errors.email.message}</small>}
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            {...register('password', { required: 'Password is required', minLength: 6 })}
          />
          {errors.password && <small className="text-danger">{errors.password.message}</small>}
        </div>
        <button type="submit" className="btn-primary w-100">Signup</button>
      </form>
    </div>
  );
};

export default Signupform;
