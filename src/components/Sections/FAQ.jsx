import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaPlus, FaMinus } from 'react-icons/fa';

const FAQ = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [activeIndex, setActiveIndex] = useState(null);

  const faqItems = [
    {
      question: "How do I schedule an appointment?",
      answer: "You can schedule an appointment by calling our reception at (555) 123-HEAL, using our online booking system, or visiting our facility in person. Same-day appointments may be available for urgent cases."
    },
    {
      question: "What insurance plans do you accept?",
      answer: "We accept most major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, and Medicare. Please contact our billing department to verify your specific insurance coverage."
    },
    {
      question: "What should I bring to my first appointment?",
      answer: "Please bring your insurance card, photo ID, list of current medications, medical history records, and any relevant test results or imaging reports from previous providers."
    },
    {
      question: "Do you offer emergency services?",
      answer: "Yes, our emergency department is open 24/7 with board-certified emergency physicians and advanced life support equipment. We're equipped to handle all types of medical emergencies."
    },
    {
      question: "How can I access my medical records?",
      answer: "You can access your medical records through our secure patient portal, or request physical copies by filling out a release form at our medical records department. Online access is available 24/7."
    },
    {
      question: "What COVID-19 safety measures are in place?",
      answer: "We follow CDC guidelines with enhanced cleaning, mandatory masking, social distancing in waiting areas, temperature checks, and telehealth options for appropriate consultations."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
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
    hidden: { y: 20, opacity: 0 },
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
          <motion.div 
            variants={itemVariants}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Find answers to common questions about our services, appointments, and patient care.
            </p>
          </motion.div>

          {/* FAQ Items */}
          <motion.div 
            variants={itemVariants}
            className="max-w-4xl mx-auto"
          >
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
                    aria-expanded={activeIndex === index}
                  >
                    <span className="text-lg font-heading font-semibold text-gray-900 pr-4">
                      {item.question}
                    </span>
                    <motion.div
                      animate={{ rotate: activeIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center"
                    >
                      {activeIndex === index ? (
                        <FaMinus className="text-primary-600 text-sm" />
                      ) : (
                        <FaPlus className="text-primary-600 text-sm" />
                      )}
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            {/* Additional Help */}
            <motion.div
              variants={itemVariants}
              className="text-center mt-12"
            >
              <div className="bg-white rounded-2xl p-8 border border-primary-200">
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                  Still have questions?
                </h3>
                <p className="text-gray-600 mb-6">
                  Our patient care team is here to help you with any additional questions or concerns.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="btn-primary">
                    Contact Support
                  </button>
                  <button className="btn-secondary">
                    Call Now: (555) 123-HEAL
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;