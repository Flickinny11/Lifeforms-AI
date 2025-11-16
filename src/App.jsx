import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VideoGeneration from './components/VideoGeneration';
import ImageEditing from './components/ImageEditing';
import AvatarCreation from './components/AvatarCreation';
import ApiIntegration from './components/ApiIntegration';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </Router>
  );
}

function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <VideoGeneration />
      <ImageEditing />
      <AvatarCreation />
      <ApiIntegration />
    </motion.div>
  );
}

export default App;

