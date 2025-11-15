import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { FaPhone, FaCalendarAlt, FaArrowRight } from 'react-icons/fa';

const CTABand = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl lg:text-4xl font-heading font-bold text-white mb-6"
          >
            Ready to Take the Next Step Towards Better Health?
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto"
          >
            Join thousands of patients who have trusted us with their healthcare journey. 
            Experience the difference of compassionate, expert medical care.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/book"
              className="btn-primary bg-white text-primary-600 hover:bg-gray-100 inline-flex items-center"
            >
              <FaCalendarAlt className="mr-2" />
              Book Appointment
              <FaArrowRight className="ml-2" />
            </Link>
            
            <div className="flex items-center space-x-2 text-white">
              <div className="w-2 h-2 bg-medical-500 rounded-full"></div>
              <span className="font-medium">Or</span>
            </div>
            
            <button className="btn-secondary bg-transparent border-white text-white hover:bg-white hover:text-primary-600 inline-flex items-center">
              <FaPhone className="mr-2" />
              Call Now: (555) 123-HEAL
            </button>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-primary-200"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-medical-500 rounded-full"></div>
              <span>No waiting periods</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-medical-500 rounded-full"></div>
              <span>Same-day appointments available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-medical-500 rounded-full"></div>
              <span>Insurance accepted</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABand;