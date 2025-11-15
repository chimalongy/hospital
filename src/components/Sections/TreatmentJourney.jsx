import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaCalendarCheck, 
  FaUserMd, 
  FaStethoscope, 
  FaClipboardCheck, 
  FaHeartbeat, 
  FaUserFriends 
} from 'react-icons/fa';

const TreatmentJourney = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const journeySteps = [
    {
      id: 1,
      icon: FaCalendarCheck,
      title: 'Initial Consultation',
      description: 'Schedule your first appointment and meet with our specialist for comprehensive assessment.',
      duration: '30-60 mins',
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 2,
      icon: FaStethoscope,
      title: 'Diagnosis & Evaluation',
      description: 'Advanced diagnostic tests and thorough medical evaluation to understand your condition.',
      duration: '1-2 days',
      color: 'from-green-500 to-green-600',
    },
    {
      id: 3,
      icon: FaUserMd,
      title: 'Treatment Planning',
      description: 'Personalized treatment plan developed by our multidisciplinary team of experts.',
      duration: '2-3 days',
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 4,
      icon: FaHeartbeat,
      title: 'Treatment Execution',
      description: 'Implementation of your customized treatment plan with continuous monitoring and care.',
      duration: 'Varies',
      color: 'from-red-500 to-red-600',
    },
    {
      id: 5,
      icon: FaClipboardCheck,
      title: 'Progress Tracking',
      description: 'Regular follow-ups and progress assessments to ensure optimal recovery.',
      duration: 'Ongoing',
      color: 'from-orange-500 to-orange-600',
    },
    {
      id: 6,
      icon: FaUserFriends,
      title: 'Aftercare Support',
      description: 'Comprehensive aftercare program and support for long-term health maintenance.',
      duration: 'Lifelong',
      color: 'from-teal-500 to-teal-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      y: 50, 
      opacity: 0,
      scale: 0.8 
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    },
  };

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: {
        duration: 1.5,
        ease: "easeOut"
      }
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
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-4">
              Your Treatment Journey
            </h2>
            <p className="text-xl text-gray-600">
              From consultation to recovery, we guide you through every step of your healthcare journey with compassion and expertise.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <motion.div
              variants={lineVariants}
              className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary-500 to-primary-700 h-full hidden lg:block"
              style={{ originY: 0 }}
            />

            {/* Journey Steps */}
            <div className="space-y-8 lg:space-y-24">
              {journeySteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  variants={itemVariants}
                  className={`relative flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pl-12' : 'lg:pr-12'} mb-8 lg:mb-0`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                    >
                      {/* Mobile Icon - Positioned at top center with gradient color */}
                      <div className={`flex lg:hidden w-16 h-16 bg-gradient-to-br ${step.color} mx-auto mb-4 rounded-full items-center justify-center flex-shrink-0 shadow-lg border-4 border-white`}>
                        <step.icon className="text-white text-xl" />
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        {/* Desktop Icon - Hidden on mobile */}
                        <div className={`hidden lg:flex w-12 h-12 bg-gradient-to-br ${step.color} rounded-xl items-center justify-center flex-shrink-0`}>
                          <step.icon className="text-white text-lg" />
                        </div>
                        <div className="flex-1 text-center lg:text-left">
                          <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 mb-3 leading-relaxed">
                            {step.description}
                          </p>
                          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
                            <span className={`text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full`}>
                              {step.duration}
                            </span>
                            <span className="text-sm text-gray-500 font-medium">
                              Step {index + 1}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Icon Circle - Hidden on mobile, shown on desktop */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 lg:translate-x-0 z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-xl border-4 border-white`}
                    >
                      <step.icon className="text-white text-xl" />
                    </motion.div>
                  </div>

                  {/* Spacer for mobile */}
                  <div className="lg:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-primary-50 to-medical-50 rounded-2xl p-8 border border-primary-100">
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                Ready to Start Your Journey?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Take the first step towards better health. Our team is here to guide you through every stage of your treatment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">
                  Book Consultation
                </button>
                <button className="btn-secondary">
                  Learn More
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TreatmentJourney;