import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Book, Zap, Copy, Check } from 'lucide-react';

const ApiIntegration = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const codeExamples = [
    {
      title: 'Generate Avatar Video',
      language: 'JavaScript',
      code: `// Generate an AI avatar video
const response = await fetch('https://api.lifeforms.ai/v1/video/generate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    avatar_id: 'avatar_123',
    script: 'Welcome to our product!',
    style: 'professional'
  })
});

const video = await response.json();`,
    },
    {
      title: 'Create Custom Avatar',
      language: 'Python',
      code: `# Create a custom AI avatar from image
import requests

response = requests.post(
    'https://api.lifeforms.ai/v1/avatar/create',
    headers={'Authorization': 'Bearer YOUR_API_KEY'},
    files={'image': open('photo.jpg', 'rb')},
    data={
        'name': 'My Avatar',
        'style': 'realistic'
    }
)

avatar = response.json()`,
    },
    {
      title: 'Edit Image with AI',
      language: 'cURL',
      code: `# AI-powered image editing
curl -X POST https://api.lifeforms.ai/v1/image/edit \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "image=@input.jpg" \\
  -F "operation=enhance" \\
  -F "parameters[quality]=high"`,
    },
  ];

  const features = [
    { icon: Zap, title: 'Fast & Reliable', description: '99.9% uptime with low latency' },
    { icon: Code, title: 'Easy Integration', description: 'RESTful API with SDKs' },
    { icon: Book, title: 'Comprehensive Docs', description: 'Detailed guides and examples' },
    { icon: Terminal, title: 'Developer-Friendly', description: 'Intuitive API design' },
  ];

  const handleCopy = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="api" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-secondary-500 to-transparent" />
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
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Terminal className="w-12 h-12 text-primary-400" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Simple API Integration</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Integrate AI-powered features into your applications with our easy-to-use APIs
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="card text-center"
            >
              <feature.icon className="w-10 h-10 text-primary-400 mx-auto mb-3" />
              <h3 className="font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Code Examples */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="space-y-8"
        >
          <h3 className="text-3xl font-bold text-center mb-8">Code Examples</h3>
          
          {codeExamples.map((example, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
              className="card"
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="text-xl font-bold">{example.title}</h4>
                  <span className="text-sm text-primary-400">{example.language}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleCopy(example.code, index)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {copiedIndex === index ? (
                    <Check className="w-5 h-5 text-green-400" />
                  ) : (
                    <Copy className="w-5 h-5 text-gray-400" />
                  )}
                </motion.button>
              </div>
              <pre className="bg-black/30 rounded-lg p-4 overflow-x-auto border border-white/10">
                <code className="text-sm text-gray-300 font-mono">{example.code}</code>
              </pre>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="card max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-gray-300 mb-6">
              Sign up now and get your API key to start building amazing AI-powered applications
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Get API Key
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                View Documentation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ApiIntegration;
