import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Home = () => {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center vh-100 text-white"
      style={{
        background: 'linear-gradient(135deg, #f3e7e9, #e3eeff)',
        color: '#333',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1 className="mb-4" style={{ fontSize: '3rem', fontWeight: 'bold',color:'#000000' }}>
        Welcome to My Blog Website
      </h1>
      <p className="mb-4 text-center" style={{ maxWidth: '600px', fontSize: '1.2rem',color:'#000000' }}>
        Explore stories, ideas, and news from around the world. Join us and be part of our journey!
      </p>
      <div className="mb-4">
        <a href="/login" className="btn btn-outline-dark mx-2 px-4 py-2">
          Login
        </a>
        <a href="/signup" className="btn btn-dark mx-2 px-4 py-2 text-white">
          Sign Up
        </a>
      </div>
      <div className="d-flex">
        <img
          src="https://media.istockphoto.com/id/1924137135/photo/online-blog-search-learning-work-internet-freelance-business-post-website-online-homepage.jpg?s=1024x1024&w=is&k=20&c=4dGL31lbpt61qk1sDXCpLm7PtZH7L6UI_2fekqS7GqQ="
          alt="Blog Preview 1"
          className="rounded mx-2"
          style={{ width: '300px', height: '300px', objectFit: 'cover' }}
        />
        <img
          src="https://media.istockphoto.com/id/1477183258/photo/woman-holding-ai-icons-with-laptop.jpg?s=1024x1024&w=is&k=20&c=k3DlRGGOL93m-81KFowGBcW2LzYYEDtBU7-MaH6s6ls="
          alt="Blog Preview 2"
          className="rounded mx-2 h-"
          style={{ width: '300px', height: '300px', objectFit: 'cover' }}
        />
      </div>
    </div>
  );
};

export default Home;
