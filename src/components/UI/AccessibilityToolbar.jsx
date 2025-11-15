import React, { useState } from 'react';
import { FaWheelchair, FaEye, FaFont, FaAdjust } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const AccessibilityToolbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const accessibilityFeatures = [
    {
      icon: FaFont,
      label: 'Increase Text Size',
      action: () => document.body.classList.toggle('text-lg'),
    },
    {
      icon: FaAdjust,
      label: 'High Contrast',
      action: () => document.body.classList.toggle('high-contrast'),
    },
    {
      icon: FaEye,
      label: 'Reading Guide',
      action: () => {
        const guide = document.createElement('div');
        guide.className = 'fixed top-0 left-0 w-full h-1 bg-yellow-400 z-50';
        document.body.appendChild(guide);
        setTimeout(() => guide.remove(), 5000);
      },
    },
  ];

  return (
    <div className="fixed top-1/2 left-0 transform -translate-y-1/2 z-40">
      {/* Toggle Button */}
      <motion.button
        initial={{ x: -20 }}
        animate={{ x: 0 }}
        whileHover={{ x: 5 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary-600 text-white p-3 rounded-r-lg shadow-lg hover:bg-primary-700 transition-colors"
      >
        <FaWheelchair size={20} />
      </motion.button>

      {/* Toolbar Options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="bg-white rounded-r-lg shadow-lg mt-2 overflow-hidden"
          >
            {accessibilityFeatures.map((feature, index) => (
              <motion.button
                key={feature.label}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={feature.action}
                className="flex items-center space-x-3 w-full p-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
              >
                <feature.icon className="text-primary-600 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  {feature.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccessibilityToolbar;