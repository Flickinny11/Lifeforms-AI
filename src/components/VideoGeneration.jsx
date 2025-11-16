import React from 'react';
import { motion } from 'framer-motion';
import { Video, Film, Clapperboard, Zap, CheckCircle } from 'lucide-react';

const VideoGeneration = () => {
  const features = [
    {
      icon: Video,
      title: 'Avatar Videos',
      description: 'Generate consistent avatar-based marketing videos with AI',
      capabilities: ['Custom avatars', 'Multiple styles', 'Brand consistency'],
    },
    {
      icon: Film,
      title: 'Product Marketing',
      description: 'Create compelling product videos automatically',
      capabilities: ['Auto-scripting', 'Scene generation', 'HD quality'],
    },
    {
      icon: Clapperboard,
      title: 'Content Automation',
      description: 'Automate video content creation at scale',
      capabilities: ['Batch processing', 'API integration', 'Fast rendering'],
    },
  ];

  return (
    <section id="video" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Zap className="w-12 h-12 text-primary-400" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">AI Video Generation</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform your ideas into professional videos with our comprehensive AI video generation APIs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="card group cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <feature.icon className="w-16 h-16 text-primary-400 mx-auto" />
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
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <button className="btn-primary text-lg px-8 py-4">
              Start Generating Videos
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoGeneration;
