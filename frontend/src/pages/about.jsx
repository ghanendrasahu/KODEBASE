import React from 'react';
import Navbar from '../components/Navbar';

const About = () => {
  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="mb-4">
          Welcome to our project! This application is designed to help users manage their projects efficiently.
        </p>
        <p className="mb-4">
          Our team is dedicated to providing the best user experience and continuously improving the platform.
        </p>
        <p className="mb-4">
          If you have any questions or feedback, feel free to reach out to us.
        </p>
      </div>
    </>
  );
};

export default About;