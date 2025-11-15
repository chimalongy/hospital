import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaPlay, FaCalendarAlt, FaPhone } from 'react-icons/fa';
import heroImage from '../../images/hero_doctor.png';
import medicalImage from '../../images/hero_doctor.png';

const Hero = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6">
              Exceptional <span className="block text-primary-200">Healthcare</span> For Everyone
            </h1>

            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Experience world-class medical care with compassion and innovation. Our team of expert doctors is dedicated to your health and well-being.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                to="/book"
                className="btn-primary bg-white text-primary-600 hover:bg-gray-100 inline-flex items-center justify-center"
              >
                <FaCalendarAlt className="mr-2" />
                Book Appointment
              </Link>
              <button className="btn-secondary bg-transparent border-white text-white hover:bg-white hover:text-primary-600 inline-flex items-center justify-center">
                <FaPlay className="mr-2" />
                Watch Video
              </button>
            </div>

            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-medical-500 rounded-full"></div>
                <span>24/7 Emergency Services</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-medical-500 rounded-full"></div>
                <span>150+ Expert Doctors</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center lg:justify-end items-center"
          >
            <img
              src={medicalImage}
              alt="Medical Animation"
              className="rounded-2xl shadow-2xl w-full max-w-md lg:max-w-lg object-cover"
            />
            {/* Floating Badges */}
            <div className="absolute -top-4 -left-4 bg-white text-primary-600 rounded-lg px-4 py-2 shadow-lg">
              <span className="font-semibold">98% Success Rate</span>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-medical-500 text-white rounded-lg px-4 py-2 shadow-lg">
              <span className="font-semibold">24/7 Care</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
