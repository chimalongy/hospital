import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaAward, FaUserMd, FaClinicMedical, FaHandHoldingHeart } from 'react-icons/fa';

const WhyChooseUs = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const features = [
    {
      icon: FaAward,
      title: 'Award Winning Care',
      description: 'Recognized for excellence in patient care and medical innovation multiple years in a row.',
    },
    {
      icon: FaUserMd,
      title: 'Expert Specialists',
      description: 'Our board-certified doctors bring decades of experience and specialized knowledge.',
    },
    {
      icon: FaClinicMedical,
      title: 'Advanced Technology',
      description: 'State-of-the-art medical equipment and cutting-edge treatment methodologies.',
    },
    {
      icon: FaHandHoldingHeart,
      title: 'Patient First Approach',
      description: 'Compassionate care tailored to individual needs with comprehensive support.',
    },
  ];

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
    <section className="section-padding">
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
              Why Choose HealthCare+
            </h2>
            <p className="text-xl text-gray-600">
              We combine medical excellence with compassionate care to deliver outstanding results for our patients.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;