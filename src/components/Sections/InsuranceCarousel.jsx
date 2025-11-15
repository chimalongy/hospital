import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const InsuranceCarousel = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const insuranceProviders = [
    { name: 'Blue Cross Blue Shield', logo: '/api/placeholder/120/60' },
    { name: 'Aetna', logo: '/api/placeholder/120/60' },
    { name: 'Cigna', logo: '/api/placeholder/120/60' },
    { name: 'UnitedHealthcare', logo: '/api/placeholder/120/60' },
    { name: 'Humana', logo: '/api/placeholder/120/60' },
    { name: 'Kaiser Permanente', logo: '/api/placeholder/120/60' },
    { name: 'Medicare', logo: '/api/placeholder/120/60' },
    { name: 'Medicaid', logo: '/api/placeholder/120/60' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div 
            variants={itemVariants}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-4">
              Accepted Insurance Providers
            </h2>
            <p className="text-xl text-gray-600">
              We work with most major insurance companies to make quality healthcare accessible and affordable.
            </p>
          </motion.div>

          {/* Insurance Logos Grid */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {insuranceProviders.map((provider, index) => (
              <motion.div
                key={provider.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 rounded-2xl p-6 flex items-center justify-center border border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-center">
                  <div className="h-12 bg-gray-200 rounded flex items-center justify-center mb-3">
                    <span className="text-gray-500 font-semibold text-sm">
                      {provider.name}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600 font-medium">
                    {provider.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Insurance Info */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <div className="bg-primary-50 rounded-2xl p-8 border border-primary-200">
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                Verify Your Insurance
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Don't see your insurance provider? Contact our billing department to verify your coverage 
                and explore available payment options.
              </p>
              <button className="btn-primary">
                Verify Coverage
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default InsuranceCarousel;