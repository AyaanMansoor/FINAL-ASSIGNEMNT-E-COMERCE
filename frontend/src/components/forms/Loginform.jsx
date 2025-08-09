import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { postReq } from '../../api/axios';
import './forms.css'
import { useNavigate } from 'react-router';
const LoginForm = () => {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await postReq('/auth/login', data);
      alert('Login successful!');

      console.log(response)
      
      navigate('/dashboard')
    } catch (error) {
      alert(error.response?.data?.error || 'Login failed!');
    }
  };

  return (
    <div className="container form-container">
      <h2 className="text-center">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className='form-wrapper w-50'>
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
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && <small className="text-danger">{errors.password.message}</small>}
        </div>
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;
