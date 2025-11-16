# LifeForms AI

A modern, animated web application for AI-powered video generation, image editing, and avatar creation. Built with React, Tailwind CSS, and Framer Motion.

![LifeForms AI Hero](https://github.com/user-attachments/assets/f59d247e-ef10-4cc4-ad7e-9c73e7b20d3f)

## Features

### 🎥 AI Video Generation
- **Avatar Videos**: Generate consistent avatar-based marketing videos with AI
- **Product Marketing**: Create compelling product videos automatically
- **Content Automation**: Automate video content creation at scale
- Comprehensive API integration for video generation

### 🖼️ AI Image & Video Editing
- **AI Enhancement**: Auto color correction, noise reduction, smart upscaling
- **Advanced Editing**: Background removal, object manipulation, style transfer
- **Smart Cropping**: Content-aware crop, auto-framing, batch processing
- Access to cutting-edge AI video editing models

### 👤 AI Avatar Creation
- **Avatar from Image**: Create custom AI avatars from photos with face recognition
- **Avatar from Description**: Generate avatars from text descriptions
- **Easy Integration**: Deploy avatars across social media and business platforms
- Support for virtual meetings, customer service, e-learning, gaming, and marketing

### 🔌 Simple API Integration
- RESTful API with comprehensive documentation
- Code examples in JavaScript, Python, and cURL
- 99.9% uptime with low latency
- Developer-friendly with intuitive design

## Tech Stack

- **React 19** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon set

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Flickinny11/Lifeforms-AI.git
cd Lifeforms-AI
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
Lifeforms-AI/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with responsive menu
│   │   ├── Hero.jsx            # Hero section with animated elements
│   │   ├── VideoGeneration.jsx # AI video generation features
│   │   ├── ImageEditing.jsx    # Image and video editing capabilities
│   │   ├── AvatarCreation.jsx  # Avatar creation and customization
│   │   ├── ApiIntegration.jsx  # API documentation and examples
│   │   └── Footer.jsx          # Footer with links and newsletter
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx               # App entry point
│   └── index.css              # Global styles with Tailwind
├── public/                     # Static assets
├── index.html                 # HTML template
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
├── vite.config.js            # Vite configuration
└── package.json              # Dependencies and scripts
```

## Design Features

- **Modern Gradient Design**: Beautiful gradient backgrounds and text
- **Smooth Animations**: Powered by Framer Motion for fluid interactions
- **Responsive Layout**: Fully responsive design for all screen sizes
- **Glass Morphism**: Modern card designs with backdrop blur effects
- **Interactive Elements**: Hover effects and animated transitions
- **Dark Theme**: Eye-friendly dark color scheme with vibrant accents

## API Integration Example

```javascript
// Generate an AI avatar video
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

const video = await response.json();
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For questions or support, please open an issue on GitHub.

---

Built with ❤️ using React, Tailwind CSS, and Framer Motion

