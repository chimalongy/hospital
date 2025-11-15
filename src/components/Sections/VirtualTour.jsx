import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaPlay, FaMapMarkerAlt, FaClock, FaUserMd } from 'react-icons/fa';
import virtualTourImage from '../../images/virtual-tour-preview.png'; // Import your image

const VirtualTour = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const features = [
    {
      icon: FaMapMarkerAlt,
      title: 'Easy Navigation',
      description: 'Find your way around our facility with interactive maps and directions.',
    },
    {
      icon: FaClock,
      title: 'Save Time',
      description: 'Familiarize yourself with our layout before your visit to save time.',
    },
    {
      icon: FaUserMd,
      title: 'Meet Locations',
      description: 'See where your appointments will take place in advance.',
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
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Content */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-6">
              Take a Virtual Tour
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Explore our state-of-the-art facilities from the comfort of your home. 
              Get familiar with our environment, amenities, and treatment areas before your visit.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-primary-600 text-lg" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-flex items-center"
            >
              <FaPlay className="mr-2" />
              Start Virtual Tour
            </motion.button>
          </motion.div>

          {/* Tour Preview */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-white relative overflow-hidden">
              {/* Image Preview */}
              <div className="relative rounded-xl h-80 overflow-hidden mb-6 group cursor-pointer">
                <img 
                  src={virtualTourImage} 
                  alt="Virtual tour preview of our medical facility showing modern reception area and waiting room"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-20 h-20 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                    <FaPlay className="text-2xl text-white" />
                  </div>
                </div>
                {/* Preview Label */}
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-sm">
                  Virtual Tour Preview
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-sm opacity-80">Treatment Rooms</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">5</div>
                  <div className="text-sm opacity-80">Specialty Centers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm opacity-80">Emergency Dept</div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default VirtualTour;