import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaStar, FaGraduationCap, FaUser, FaTimes } from 'react-icons/fa';
import doctorsData from '../../data/doctors.json';


// Import your doctor images
import doctor1 from '../../images/1.jpg';
import doctor2 from  '../../images/2.jpg';

import doctor3 from '../../images/3.jpg';

import doctor4 from  '../../images/4.jpg';


const MeetDoctors = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Map doctor IDs to imported images
  const doctorImages = {
    1: doctor1,
    2: doctor2,
    3: doctor3,
    4: doctor4,
  };

  const openModal = (doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDoctor(null);
    document.body.style.overflow = 'unset';
  };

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
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-4">
              Meet Our Expert Doctors
            </h2>
            <p className="text-xl text-gray-600">
              Our team of board-certified specialists is dedicated to providing you with the highest quality medical care.
            </p>
          </motion.div>

          {/* Doctors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctorsData.map((doctor) => (
              <motion.div
                key={doctor.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => openModal(doctor)}
              >
                <div className="h-48 bg-gradient-to-br from-primary-500 to-primary-600 relative overflow-hidden">
                  {/* Doctor image */}
                  <img 
                    src={doctorImages[doctor.id]} 
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to gradient background if image fails to load
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback icon in case image doesn't load */}
                  <div className="absolute inset-0 bg-primary-400 flex items-center justify-center hidden">
                    <FaUser className="text-white text-6xl" />
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="font-semibold text-sm">{doctor.rating}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-primary-600 font-medium mb-3">{doctor.specialization}</p>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <FaGraduationCap className="mr-2" />
                    <span>{doctor.experience} years experience</span>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {doctor.bio}
                  </p>
                  
                  <button className="w-full mt-4 bg-primary-50 text-primary-600 font-medium py-2 rounded-lg hover:bg-primary-100 transition-colors">
                    View Profile
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Doctor Modal */}
        <AnimatePresence>
          {isModalOpen && selectedDoctor && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <button
                    onClick={closeModal}
                    className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
                  >
                    <FaTimes className="text-gray-600" />
                  </button>
                  
                  <div className="h-64 bg-gradient-to-br from-primary-500 to-primary-600 relative overflow-hidden">
                    <img 
                      src={doctorImages[selectedDoctor.id]} 
                      alt={selectedDoctor.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    {/* Fallback icon */}
                    <div className="absolute inset-0 bg-primary-400 flex items-center justify-center hidden">
                      <FaUser className="text-white text-8xl" />
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-1">
                          {selectedDoctor.name}
                        </h2>
                        <p className="text-primary-600 text-lg font-medium mb-2">
                          {selectedDoctor.specialization}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <FaStar className="text-yellow-400" />
                            <span>{selectedDoctor.rating} Rating</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaUser className="text-primary-500" />
                            <span>{selectedDoctor.patients.toLocaleString()}+ Patients</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaGraduationCap className="text-primary-500" />
                            <span>{selectedDoctor.experience} years</span>
                          </div>
                        </div>
                      </div>
                      
                      <button className="btn-primary mt-4 lg:mt-0">
                        Book Appointment
                      </button>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-heading font-semibold text-gray-900 mb-2">Education</h3>
                        <p className="text-gray-600">{selectedDoctor.education}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-heading font-semibold text-gray-900 mb-2">About Dr. {selectedDoctor.name.split(' ')[1]}</h3>
                        <p className="text-gray-600 leading-relaxed">{selectedDoctor.bio}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-heading font-semibold text-gray-900 mb-3">Specializations</h3>
                        <div className="flex flex-wrap gap-2">
                          {['Preventive Care', 'Diagnostics', 'Treatment Planning', 'Follow-up Care'].map((spec) => (
                            <span
                              key={spec}
                              className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MeetDoctors;