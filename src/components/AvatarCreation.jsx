import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCircle, Palette, Share2, CheckCircle, Sparkles } from 'lucide-react';

const AvatarCreation = () => {
  const features = [
    {
      icon: UserCircle,
      title: 'Avatar from Image',
      description: 'Create custom AI avatars from photos',
      capabilities: ['Face recognition', 'Style customization', 'High-quality output'],
    },
    {
      icon: Palette,
      title: 'Avatar from Description',
      description: 'Generate avatars from text descriptions',
      capabilities: ['Text-to-avatar', 'Multiple styles', 'Brand alignment'],
    },
    {
      icon: Share2,
      title: 'Easy Integration',
      description: 'Deploy avatars across platforms',
      capabilities: ['Social media ready', 'Business chat integration', 'API support'],
    },
  ];

  const useCases = [
    { name: 'Virtual Meetings', icon: '💼' },
    { name: 'Social Media', icon: '📱' },
    { name: 'Customer Service', icon: '💬' },
    { name: 'E-learning', icon: '📚' },
    { name: 'Gaming', icon: '🎮' },
    { name: 'Marketing', icon: '📊' },
  ];

  return (
    <section id="avatar" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl"
        />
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
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Users className="w-12 h-12 text-primary-400" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">AI Avatar Creation</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Create, customize, and deploy AI avatars for business and social platforms with powerful APIs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="card group cursor-pointer relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <motion.div
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="mb-6 relative z-10"
              >
                <feature.icon className="w-16 h-16 text-primary-400 mx-auto" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-3 relative z-10">{feature.title}</h3>
              <p className="text-gray-300 mb-6 relative z-10">{feature.description}</p>
              <ul className="space-y-3 relative z-10">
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
                className="mt-6 w-full btn-secondary relative z-10"
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Use Cases Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="card max-w-5xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-primary-400" />
            <h3 className="text-2xl font-bold text-center">Use Cases</h3>
          </div>
          <p className="text-gray-300 text-center mb-8">
            Deploy your AI avatars across multiple platforms and scenarios
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {useCases.map((useCase, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="bg-white/5 rounded-lg p-4 text-center cursor-pointer border border-white/10 hover:border-primary-500 transition-colors"
              >
                <div className="text-3xl mb-2">{useCase.icon}</div>
                <p className="font-semibold text-sm">{useCase.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-4"
          >
            Create Your Avatar
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default AvatarCreation;
