import React from 'react';
import { motion } from 'framer-motion';
import { Image, Wand2, Layers, Scissors, CheckCircle } from 'lucide-react';

const ImageEditing = () => {
  const features = [
    {
      icon: Wand2,
      title: 'AI Enhancement',
      description: 'Enhance images with advanced AI algorithms',
      capabilities: ['Auto color correction', 'Noise reduction', 'Smart upscaling'],
    },
    {
      icon: Layers,
      title: 'Advanced Editing',
      description: 'Professional-grade editing tools powered by AI',
      capabilities: ['Background removal', 'Object manipulation', 'Style transfer'],
    },
    {
      icon: Scissors,
      title: 'Smart Cropping',
      description: 'Intelligent cropping and composition',
      capabilities: ['Content-aware crop', 'Auto-framing', 'Batch processing'],
    },
  ];

  return (
    <section id="editing" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-500 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Image className="w-12 h-12 text-secondary-400" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">AI Image & Video Editing</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive AI-powered editing tools for images and videos with seamless API integration
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="card group cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className="mb-6"
              >
                <feature.icon className="w-16 h-16 text-secondary-400 mx-auto" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-300 mb-6">{feature.description}</p>
              <ul className="space-y-3">
                {feature.capabilities.map((capability, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-center text-gray-400"
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0" />
                    <span>{capability}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 w-full btn-secondary"
              >
                Explore Tools
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 card max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold mb-4 text-center">Video Editing Models</h3>
          <p className="text-gray-300 text-center mb-6">
            Access cutting-edge AI video editing models through our API
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Stabilization', 'Color Grading', 'Frame Interpolation', 'Object Tracking'].map((model, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                whileHover={{ scale: 1.1 }}
                className="bg-white/5 rounded-lg p-4 text-center cursor-pointer border border-white/10 hover:border-primary-500 transition-colors"
              >
                <p className="font-semibold">{model}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-4"
          >
            Try Editing Tools
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageEditing;
