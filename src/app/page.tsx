'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const pillarsData = [
  {
    id: 'music',
    title: 'Music',
    icon: '🎵',
    description: 'Traditional and contemporary sounds harmonizing in nature',
    details: [
      'Live acoustic performances',
      'Electronic fusion sets',
      'Traditional folk music',
      'Sound healing sessions'
    ]
  },
  {
    id: 'culture',
    title: 'Culture',
    icon: '🏛️',
    description: 'Celebrating the rich heritage of Bangladesh and global traditions',
    details: [
      'Cultural exhibitions',
      'Heritage showcases',
      'Traditional crafts',
      'Storytelling circles'
    ]
  },
  {
    id: 'love',
    title: 'Love',
    icon: '💚',
    description: 'Fostering connections between people and nature',
    details: [
      'Community bonding',
      'Family activities',
      'Inclusive spaces',
      'Connection rituals'
    ]
  },
  {
    id: 'oneness',
    title: 'Oneness',
    icon: '🌍',
    description: 'Unity with nature and each other in shared celebration',
    details: [
      'Meditation sessions',
      'Group ceremonies',
      'Collective art',
      'Shared experiences'
    ]
  },
  {
    id: 'art',
    title: 'Art',
    icon: '🎨',
    description: 'Creative expressions inspired by the natural world',
    details: [
      'Nature installations',
      'Interactive art',
      'Live painting',
      'Sculpture gardens'
    ]
  },
  {
    id: 'environment',
    title: 'Environment',
    icon: '🌲',
    description: 'Sustainable practices and environmental awareness',
    details: [
      'Eco workshops',
      'Sustainable practices',
      'Wildlife conservation',
      'Green technology'
    ]
  },
  {
    id: 'wellbeing',
    title: 'Well-being',
    icon: '🧘',
    description: 'Holistic health and mindfulness in natural settings',
    details: [
      'Yoga sessions',
      'Wellness workshops',
      'Mindfulness activities',
      'Healthy cuisine'
    ]
  },
  {
    id: 'freedom',
    title: 'Freedom',
    icon: '🕊️',
    description: 'Liberation of spirit through natural connection',
    details: [
      'Open expression',
      'Creative freedom',
      'Nature exploration',
      'Personal growth'
    ]
  }
]

const showcaseData = [
  {
    id: 'local-soul',
    title: 'Local Soul',
    subtitle: 'Roots of Bangladesh',
    description: 'Experience the authentic sounds and traditions of Bangladesh',
    features: ['Baul Folk Music', 'Bhatiali River Songs', 'Rabindra Fusion', 'Classical Dance', 'Traditional Instruments']
  },
  {
    id: 'global-harmony',
    title: 'Global Harmony',
    subtitle: 'International Artists',
    description: 'Performers from around the world bringing diverse cultural expressions',
    features: ['UK Electronic Artists', 'Japanese Taiko Drums', 'Brazilian Capoeira', 'African Rhythms', 'European Folk']
  },
  {
    id: 'bangladesh-heritage',
    title: 'Bangladesh Heritage',
    subtitle: 'Cultural Showcase',
    description: 'Immersive experiences showcasing Bangladesh\'s rich cultural tapestry',
    features: ['Tribal Dances', 'Traditional Crafts', 'Heritage Food', 'Folk Stories', 'Ancient Rituals']
  },
  {
    id: 'global-exchange',
    title: 'Global Exchange',
    subtitle: 'Cultural Fusion',
    description: 'Collaborative workshops and cross-cultural experiences',
    features: ['Music Workshops', 'Cultural Rituals', 'Storytelling', 'Art Collaborations', 'Language Exchange']
  }
]

const stagesData = [
  {
    id: 'sapphire',
    name: 'Sapphire',
    subtitle: 'Main Stage',
    time: '3 PM – 12 AM',
    description: 'The heart of the festival featuring headline acts and major performances',
    capacity: '5,000 people',
    features: ['Live Bands', 'DJ Sets', 'Cultural Performances', 'LED Production', 'Premium Sound System']
  },
  {
    id: 'zuke',
    name: 'Zuke',
    subtitle: 'Family & Kids Stage',
    time: '10 AM – 8 PM',
    description: 'A magical space designed for families and children to explore and create',
    capacity: '1,500 people',
    features: ['Interactive Shows', 'Art Workshops', 'Storytelling', 'Educational Activities', 'Safe Environment']
  },
  {
    id: 'pool',
    name: 'Swimming Pool Stage',
    subtitle: 'For Everyone',
    time: '12 PM – 10 PM',
    description: 'Unique aquatic entertainment combining music, water, and fun',
    capacity: '800 people',
    features: ['DJ Sessions', 'Pool Parties', 'Water Shows', 'Aquatic Fun', 'Sunset Sets']
  }
]

const locationData = {
  venue: {
    name: "The Royena Resort Ltd",
    location: "Gazipur, Bangladesh",
    address: "Bhawal National Park Road, Gazipur",
    coordinates: {
      lat: 24.0089,
      lng: 90.4125
    }
  },
  description: {
    tagline: "Forest Roof • Earth Stage • Sky Ceiling",
    details: "Experience Miyata Festival in a venue where nature becomes the architecture. Under the canopy of ancient trees, upon the foundation of sacred earth, beneath the infinite expanse of sky.",
    features: [
      "Natural Forest Canopy",
      "Open-Air Amphitheater",
      "Eco-Friendly Infrastructure",
      "Sustainable Facilities"
    ]
  },
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.6234567890123!2d90.41000000000001!3d24.008900000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDAwJzMyLjAiTiA5MMKwMjQnNDUuMCJF!5e0!3m2!1sen!2sbd!4v1234567890123!5m2!1sen!2sbd"
}

const contactData = {
  website: "www.miyatafest.bd.com",
  email: "info@miyatafest.bd.com",
  phone: "+880 XXX-XXXX-XXXX",
  socialMedia: [
    {
      name: "Facebook",
      url: "https://facebook.com/miyatafestival",
      icon: "📘",
      color: "#1877f2"
    },
    {
      name: "Instagram", 
      url: "https://instagram.com/miyatafestival",
      icon: "📸",
      color: "#e4405f"
    },
    {
      name: "Twitter",
      url: "https://twitter.com/miyatafestival", 
      icon: "🐦",
      color: "#1da1f2"
    },
    {
      name: "YouTube",
      url: "https://youtube.com/miyatafestival",
      icon: "📺",
      color: "#ff0000"
    },
    {
      name: "TikTok",
      url: "https://tiktok.com/@miyatafestival",
      icon: "🎵",
      color: "#000000"
    }
  ]
}

// Animated Section Dividers
const WaveDivider = () => (
  <div className="relative w-full h-20 overflow-hidden">
    <motion.svg
      className="absolute bottom-0 w-full h-full"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    >
      <motion.path
        d="M0,60 C300,20 600,100 900,60 C1050,30 1150,80 1200,60 L1200,120 L0,120 Z"
        fill="rgba(34, 197, 94, 0.1)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
      />
      <motion.path
        d="M0,80 C300,40 600,120 900,80 C1050,50 1150,100 1200,80 L1200,120 L0,120 Z"
        fill="rgba(34, 197, 94, 0.05)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
      />
    </motion.svg>
  </div>
)

const ForestSilhouetteDivider = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="relative w-full h-32 overflow-hidden">
      <motion.svg
        className="absolute bottom-0 w-full h-full"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        {/* Animated tree silhouettes */}
        {[...Array(15)].map((_, index) => (
          <motion.polygon
            key={index}
            points={`${index * 80},120 ${index * 80},${60 + (index % 3) * 10} ${index * 80 + 50},${20 + (index % 4) * 15} ${index * 80 + 100},${60 + (index % 3) * 10} ${index * 80 + 100},120`}
            fill={index % 2 === 0 ? "#0d240d" : "#1a3d1a"}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={isInView ? { scaleY: 1, opacity: 0.6 } : { scaleY: 0, opacity: 0 }}
            transition={{ duration: 1, delay: index * 0.1 }}
            style={{ transformOrigin: "bottom" }}
          />
        ))}
      </motion.svg>
    </div>
  )
}

export default function Home() {
  // Framer Motion scroll hooks for parallax
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 1000], [0, -300])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3])
  
  // Refs for in-view animations
  const aboutRef = useRef<HTMLElement>(null)
  const pillarsRef = useRef<HTMLElement>(null)
  const showcaseRef = useRef<HTMLElement>(null)
  const stagesRef = useRef<HTMLElement>(null)
  const locationRef = useRef<HTMLElement>(null)
  const contactRef = useRef<HTMLElement>(null)
  
  // In-view state using Framer Motion
  const aboutInView = useInView(aboutRef, { once: true, margin: "-100px" })
  const pillarsInView = useInView(pillarsRef, { once: true, margin: "-100px" })
  const showcaseInView = useInView(showcaseRef, { once: true, margin: "-100px" })
  const stagesInView = useInView(stagesRef, { once: true, margin: "-100px" })
  const locationInView = useInView(locationRef, { once: true, margin: "-100px" })
  const contactInView = useInView(contactRef, { once: true, margin: "-100px" })

  return (
    <div className="relative">
      {/* Hero Section */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ opacity: heroOpacity }}
      >
        {/* Background Image/Video Container with Parallax */}
        <motion.div 
          className="absolute inset-0"
          style={{ y: heroY }}
        >
          {/* Background Image with Parallax Effect */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-110"
            style={{
              backgroundImage: `url('data:image/svg+xml,${encodeURIComponent(`
                <svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="forestGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style="stop-color:#0d240d;stop-opacity:1" />
                      <stop offset="50%" style="stop-color:#1e431e;stop-opacity:1" />
                      <stop offset="100%" style="stop-color:#256425;stop-opacity:1" />
                    </linearGradient>
                  </defs>
                  <rect width="1920" height="1080" fill="url(#forestGrad)"/>
                  <polygon points="0,800 200,400 400,800" fill="#0d240d" opacity="0.6"/>
                  <polygon points="300,900 500,300 700,900" fill="#1a3d1a" opacity="0.5"/>
                  <polygon points="600,850 800,350 1000,850" fill="#0d240d" opacity="0.7"/>
                  <polygon points="900,900 1100,250 1300,900" fill="#1a3d1a" opacity="0.4"/>
                  <polygon points="1200,800 1400,400 1600,800" fill="#0d240d" opacity="0.6"/>
                  <polygon points="1500,900 1700,300 1920,900" fill="#1a3d1a" opacity="0.5"/>
                  <circle cx="300" cy="600" r="4" fill="#22c55e" opacity="0.8">
                    <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="800" cy="500" r="3" fill="#4ade80" opacity="0.6">
                    <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="1200" cy="650" r="5" fill="#86efac" opacity="0.7">
                    <animate attributeName="opacity" values="0.4;0.7;0.4" dur="2.5s" repeatCount="indefinite"/>
                  </circle>
                </svg>
              `)}')`,
            }}
          />
          
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/60 via-forest-900/40 to-forest-800/60"></div>
          
          {/* Animated Particle Overlay */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, index) => (
              <motion.div 
                key={index}
                className={`absolute w-${index % 2 === 0 ? '2' : '1'} h-${index % 2 === 0 ? '2' : '1'} bg-glow-400 rounded-full opacity-60`}
                style={{
                  top: `${25 + index * 15}%`,
                  left: `${20 + index * 20}%`,
                }}
                animate={{ 
                  opacity: [0.3, 0.8, 0.3],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 2 + index * 0.5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: index * 0.5
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Hero Content */}
        <motion.div 
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Main Title */}
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            <motion.span 
              className="bg-glow-gradient bg-clip-text text-transparent drop-shadow-2xl"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              Miyata Festival
            </motion.span>
          </motion.h1>
          
          {/* Tagline */}
          <motion.div 
            className="text-2xl md:text-3xl lg:text-4xl text-forest-100 mb-8 font-light tracking-wider"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          >
            {['Music', 'Culture', 'Love', 'Oneness'].map((word, index) => (
              <span key={word}>
                <motion.span 
                  className="inline-block mx-2 text-glow-400"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {word}
                </motion.span>
                {index < 3 && <span className="text-glow-300">•</span>}
              </span>
            ))}
          </motion.div>
          
          {/* Date and Venue */}
          <motion.div 
            className="flex flex-col lg:flex-row gap-6 lg:gap-12 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
          >
            <motion.div 
              className="flex items-center text-forest-100 bg-forest-900/30 backdrop-blur-sm px-6 py-3 rounded-full border border-glow-400/30"
              whileHover={{ scale: 1.05, borderColor: "rgba(34, 197, 94, 0.5)" }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <span className="mr-3 text-3xl">📅</span>
              <span className="text-xl font-medium">October 24-25, 2025</span>
            </motion.div>
            <motion.div 
              className="flex items-center text-forest-100 bg-forest-900/30 backdrop-blur-sm px-6 py-3 rounded-full border border-glow-400/30"
              whileHover={{ scale: 1.05, borderColor: "rgba(34, 197, 94, 0.5)" }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <span className="mr-3 text-3xl">📍</span>
              <span className="text-xl font-medium">The Royena Resort, Gazipur</span>
            </motion.div>
          </motion.div>
          
          {/* Call to Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: "easeOut" }}
          >
            <motion.button 
              className="group relative bg-glow-gradient text-forest-950 font-bold py-6 px-12 rounded-full text-xl overflow-hidden"
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 0 40px rgba(34, 197, 94, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-glow-400 via-glow-500 to-glow-400"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ 
                  backgroundPosition: {
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "linear" 
                  },
                  opacity: { duration: 0.3 }
                }}
              />
              <span className="relative z-10 flex items-center">
                🎫
                <span className="ml-3">Book Tickets</span>
              </span>
            </motion.button>
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div 
            className="absolute bottom-[-150px] left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          >
            <div className="flex flex-col items-center text-forest-200">
              <span className="text-sm mb-2">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-glow-400 rounded-full flex justify-center">
                <motion.div 
                  className="w-1 h-3 bg-glow-400 rounded-full mt-2"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Section Divider */}
      <WaveDivider />

      {/* About Section */}
      <motion.section 
        ref={aboutRef}
        className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-forest-950/50 to-forest-900/30"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Column - Text Content */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.h2 
                className="text-4xl md:text-5xl lg:text-6xl font-bold bg-glow-gradient bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 30 }}
                animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                About Miyata Festival
              </motion.h2>
              
              <motion.div 
                className="w-16 h-1 bg-glow-gradient rounded-full"
                initial={{ scaleX: 0 }}
                animate={aboutInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              />
              
              <div className="space-y-6 text-forest-100">
                <motion.p 
                  className="text-xl md:text-2xl font-medium text-glow-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                >
                  First-ever Forest Festival in Bangladesh
                </motion.p>
                
                <motion.p 
                  className="text-lg md:text-xl leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                >
                  Miyata Festival is a groundbreaking celebration of nature, survival, and cultural heritage. 
                  Set against the backdrop of Bangladesh&apos;s stunning natural landscape, this unique event marks 
                  a new era in sustainable festival experiences.
                </motion.p>
                
                <motion.p 
                  className="text-lg md:text-xl leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
                >
                  Our festival offers immersive experiences that seamlessly blend music, culture, art, and nature, 
                  creating unforgettable moments where creativity meets conservation.
                </motion.p>
              </div>
              
              <motion.div 
                className="flex flex-wrap gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              >
                {[
                  { icon: "🌲", text: "Eco-Friendly" },
                  { icon: "🎵", text: "Cultural Heritage" },
                  { icon: "🎨", text: "Immersive Art" }
                ].map((badge, index) => (
                  <motion.div 
                    key={badge.text}
                    className="flex items-center space-x-2 bg-forest-900/40 px-4 py-2 rounded-full border border-glow-400/30"
                    whileHover={{ 
                      scale: 1.05, 
                      borderColor: "rgba(34, 197, 94, 0.5)",
                      backgroundColor: "rgba(34, 197, 94, 0.1)"
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <span className="text-glow-400">{badge.icon}</span>
                    <span className="text-forest-200">{badge.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column - Simple Animated Graphic */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            >
              <motion.div 
                className="w-full h-96 bg-gradient-to-br from-forest-800/50 to-forest-900/30 rounded-2xl border border-glow-400/20 flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <motion.div
                  className="text-8xl"
                  animate={{ 
                    rotate: [-5, 5],
                    scale: [1, 1.1]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    repeatType: "reverse",
                    ease: "easeInOut" 
                  }}
                >
                  🌲
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Forest Divider */}
      <ForestSilhouetteDivider />

      {/* Eight Pillars Section */}
      <motion.section 
        ref={pillarsRef}
        className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0d240d 0%, #1e431e 25%, #256425 50%, #1e431e 75%, #0d240d 100%)'
        }}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, index) => (
            <motion.div 
              key={index}
              className={`absolute w-32 h-32 bg-glow-${400 + (index % 2) * 100}/10 rounded-full blur-3xl`}
              style={{
                top: `${10 + (index % 4) * 25}%`,
                left: `${5 + (index % 3) * 40}%`,
              }}
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{ 
                duration: 4 + index, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: index * 0.5
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={pillarsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-glow-gradient bg-clip-text text-transparent mb-6">
              Eight Pillars of Miyata
            </h2>
            <div className="w-24 h-1 bg-glow-gradient rounded-full mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl text-forest-200 max-w-4xl mx-auto leading-relaxed">
              Our festival is built upon eight fundamental pillars that create a holistic experience connecting you with nature, culture, and community.
            </p>
          </motion.div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {pillarsData.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                className="group relative bg-forest-900/30 backdrop-blur-sm border border-glow-400/20 rounded-2xl p-6 lg:p-8 hover:border-glow-400/50 transition-all duration-500"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={pillarsInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  boxShadow: "0 20px 40px rgba(34, 197, 94, 0.2)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Glow effect */}
                <motion.div 
                  className="absolute inset-0 bg-glow-gradient opacity-0 rounded-2xl blur-xl"
                  whileHover={{ opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div 
                    className="text-5xl lg:text-6xl mb-4 text-center"
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 5
                    }}
                    animate={{
                      rotate: [-2, 2]
                    }}
                    transition={{ 
                      scale: { type: "spring", stiffness: 400, damping: 10 },
                      rotate: { 
                        duration: 2, 
                        repeat: Infinity, 
                        repeatType: "reverse",
                        ease: "easeInOut" 
                      }
                    }}
                  >
                    {pillar.icon}
                  </motion.div>
                  
                  {/* Title */}
                  <h3 className="text-xl lg:text-2xl font-bold text-glow-400 mb-3 text-center group-hover:text-glow-300 transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-forest-200 text-center text-sm lg:text-base leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                  
                  {/* Expandable Details */}
                  <motion.div 
                    className="overflow-hidden"
                    initial={false}
                    animate={{ height: "auto" }}
                  >
                    <motion.div
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      whileHover={{ opacity: 1 }}
                    >
                      <div className="border-t border-glow-400/30 pt-4 mt-4">
                        <ul className="space-y-2">
                          {pillar.details.map((detail, detailIndex) => (
                            <motion.li 
                              key={detailIndex}
                              className="flex items-center text-forest-300 text-sm"
                              initial={{ opacity: 0, x: -10 }}
                              whileHover={{ opacity: 1, x: 0 }}
                              transition={{ delay: detailIndex * 0.1 }}
                            >
                              <span className="text-glow-400 mr-2">•</span>
                              {detail}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Wave Divider */}
      <WaveDivider />

      {/* Music & Culture Showcase Section */}
      <motion.section 
        ref={showcaseRef}
        className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-forest-900/40 to-forest-800/60"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={showcaseInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-glow-gradient bg-clip-text text-transparent mb-6">
              Music & Culture Showcase
            </h2>
            <div className="w-24 h-1 bg-glow-gradient rounded-full mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl text-forest-200 max-w-4xl mx-auto leading-relaxed">
              Experience a rich tapestry of sounds and traditions from Bangladesh and around the world.
            </p>
          </motion.div>

          {/* Showcase Cards - Horizontal Scroll */}
          <div className="relative">
            <motion.div 
              className="flex gap-6 lg:gap-8 overflow-x-auto pb-6 scrollbar-hide"
              initial={{ opacity: 0 }}
              animate={showcaseInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              {showcaseData.map((showcase, index) => (
                <motion.div
                  key={showcase.id}
                  className="group relative flex-shrink-0 w-80 lg:w-96 bg-forest-900/40 backdrop-blur-lg border border-glow-400/30 rounded-2xl overflow-hidden"
                  initial={{ opacity: 0, x: 50, scale: 0.9 }}
                  animate={showcaseInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 50, scale: 0.9 }}
                  transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.02,
                    y: -5,
                    boxShadow: "0 25px 50px rgba(34, 197, 94, 0.2)"
                  }}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <motion.div 
                      className="w-full h-full bg-gradient-to-br from-glow-400 to-glow-600"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10 p-6 lg:p-8">
                    <motion.h3 
                      className="text-2xl lg:text-3xl font-bold text-glow-400 mb-2 group-hover:text-glow-300 transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      {showcase.title}
                    </motion.h3>
                    
                    <p className="text-forest-300 text-lg mb-4 font-medium">
                      {showcase.subtitle}
                    </p>
                    
                    <p className="text-forest-200 leading-relaxed mb-6">
                      {showcase.description}
                    </p>
                    
                    {/* Features List */}
                    <motion.div 
                      className="space-y-2"
                      initial={{ opacity: 0.7 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {showcase.features.map((feature, featureIndex) => (
                        <motion.div 
                          key={featureIndex}
                          className="flex items-center text-forest-300"
                          initial={{ opacity: 0, x: -10 }}
                          animate={showcaseInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                          transition={{ delay: (index * 0.2) + (featureIndex * 0.1) }}
                          whileHover={{ x: 5, color: "#4ade80" }}
                        >
                          <span className="text-glow-400 mr-3">▶</span>
                          {feature}
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                  
                  {/* Hover Glow */}
                  <motion.div 
                    className="absolute inset-0 bg-glow-gradient opacity-0 rounded-2xl"
                    whileHover={{ opacity: 0.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Forest Divider */}
      <ForestSilhouetteDivider />

      {/* Stages & Venue Section */}
      <motion.section 
        ref={stagesRef}
        className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-forest-950/80 to-forest-900/60"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={stagesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-glow-gradient bg-clip-text text-transparent mb-6">
              Stages & Venue
            </h2>
            <div className="w-24 h-1 bg-glow-gradient rounded-full mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl text-forest-200 max-w-4xl mx-auto leading-relaxed">
              Three unique stages designed to create unforgettable experiences for every festival-goer.
            </p>
          </motion.div>

          {/* Stages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {stagesData.map((stage, index) => (
              <motion.div
                key={stage.id}
                className="group relative bg-forest-900/40 backdrop-blur-lg border border-glow-400/30 rounded-2xl p-6 lg:p-8 overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                animate={stagesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  borderColor: "rgba(34, 197, 94, 0.5)"
                }}
              >
                {/* Stage Icon */}
                <motion.div 
                  className="w-16 h-16 bg-glow-gradient rounded-full flex items-center justify-center mb-6 mx-auto text-2xl"
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 360
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {index === 0 ? '🎭' : index === 1 ? '👨‍👩‍👧‍👦' : '🏊‍♀️'}
                </motion.div>
                
                {/* Stage Name */}
                <motion.h3 
                  className="text-2xl lg:text-3xl font-bold text-glow-400 mb-2 text-center group-hover:text-glow-300 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {stage.name}
                </motion.h3>
                
                <p className="text-forest-300 text-lg mb-2 text-center font-medium">
                  {stage.subtitle}
                </p>
                
                {/* Timing */}
                <motion.div 
                  className="flex items-center justify-center mb-4 bg-forest-800/50 px-4 py-2 rounded-full"
                  whileHover={{ backgroundColor: "rgba(34, 197, 94, 0.1)" }}
                >
                  <span className="text-glow-400 mr-2">⏰</span>
                  <span className="text-forest-200 font-medium">{stage.time}</span>
                </motion.div>
                
                {/* Description */}
                <p className="text-forest-200 text-center leading-relaxed mb-4">
                  {stage.description}
                </p>
                
                {/* Capacity */}
                <motion.div 
                  className="text-center mb-6 text-forest-300"
                  whileHover={{ color: "#4ade80" }}
                >
                  <span className="text-glow-400">👥</span> {stage.capacity}
                </motion.div>
                
                {/* Features */}
                <div className="space-y-2">
                  {stage.features.map((feature, featureIndex) => (
                    <motion.div 
                      key={featureIndex}
                      className="flex items-center text-forest-300 text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      animate={stagesInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{ delay: (index * 0.2) + (featureIndex * 0.1) }}
                      whileHover={{ x: 5, color: "#4ade80" }}
                    >
                      <span className="text-glow-400 mr-2">✨</span>
                      {feature}
                    </motion.div>
                  ))}
                </div>
                
                {/* Hover Glow */}
                <motion.div 
                  className="absolute inset-0 bg-glow-gradient opacity-0 rounded-2xl"
                  whileHover={{ opacity: 0.05 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Wave Divider */}
      <WaveDivider />

      {/* Location Section */}
      <motion.section
        ref={locationRef}
        className="relative py-0 overflow-hidden"
      >
        {/* Full-width Parallax Forest Background */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url('data:image/svg+xml,${encodeURIComponent(`
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="forestLocationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#0d240d;stop-opacity:1" />
                    <stop offset="30%" style="stop-color:#1a3d1a;stop-opacity:1" />
                    <stop offset="60%" style="stop-color:#256425;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#1e431e;stop-opacity:1" />
                  </linearGradient>
                </defs>
                <rect width="1920" height="1080" fill="url(#forestLocationGrad)"/>
                <polygon points="0,700 150,200 300,700" fill="#0d240d" opacity="0.3"/>
                <polygon points="200,750 350,150 500,750" fill="#1a3d1a" opacity="0.5"/>
                <polygon points="400,720 550,180 700,720" fill="#0d240d" opacity="0.3"/>
                <polygon points="600,760 750,120 900,760" fill="#1a3d1a" opacity="0.5"/>
                <polygon points="800,730 950,160 1100,730" fill="#0d240d" opacity="0.3"/>
                <polygon points="1000,770 1150,100 1300,770" fill="#1a3d1a" opacity="0.5"/>
                <polygon points="1200,740 1350,140 1500,740" fill="#0d240d" opacity="0.3"/>
                <polygon points="1400,780 1550,80 1700,780" fill="#1a3d1a" opacity="0.5"/>
                <polygon points="1600,750 1750,120 1920,750" fill="#0d240d" opacity="0.3"/>
              </svg>
            `)}`
          }}
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-900/60 to-forest-950/80"></div>

        {/* Content Container */}
        <div className="relative z-10 py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            {/* Section Header */}
            <motion.div 
              className="text-center mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 30 }}
              animate={locationInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-glow-gradient bg-clip-text text-transparent mb-6">
                Festival Location
              </h2>
              <div className="w-24 h-1 bg-glow-gradient rounded-full mx-auto mb-6"></div>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

              {/* Left Column - Floating Text Cards */}
              <div className="space-y-8">

                {/* Venue Name Card */}
                <motion.div 
                  className="group relative bg-forest-900/40 backdrop-blur-lg border border-glow-400/30 rounded-2xl p-6 lg:p-8 shadow-glow/20"
                  initial={{ opacity: 0, x: -50 }}
                  animate={locationInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 20px 40px rgba(34, 197, 94, 0.2)"
                  }}
                >
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">🏞️</span>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-glow-400 group-hover:text-glow-300 transition-colors duration-300">
                        {locationData.venue.name}
                      </h3>
                      <p className="text-forest-200 text-lg">
                        {locationData.venue.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-forest-300 leading-relaxed">
                    {locationData.venue.address}
                  </p>
                </motion.div>

                {/* Tagline Card */}
                <motion.div 
                  className="group relative bg-forest-900/40 backdrop-blur-lg border border-glow-400/30 rounded-2xl p-6 lg:p-8 shadow-glow/20"
                  initial={{ opacity: 0, x: -50 }}
                  animate={locationInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 20px 40px rgba(34, 197, 94, 0.2)"
                  }}
                >
                  <h4 className="text-xl lg:text-2xl font-bold text-glow-400 mb-4 group-hover:text-glow-300 transition-colors duration-300">
                    {locationData.description.tagline}
                  </h4>
                  <p className="text-forest-200 leading-relaxed text-lg">
                    {locationData.description.details}
                  </p>
                </motion.div>

                {/* Features Card */}
                <motion.div 
                  className="group relative bg-forest-900/40 backdrop-blur-lg border border-glow-400/30 rounded-2xl p-6 lg:p-8 shadow-glow/20"
                  initial={{ opacity: 0, x: -50 }}
                  animate={locationInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 20px 40px rgba(34, 197, 94, 0.2)"
                  }}
                >
                  <h4 className="text-xl font-bold text-glow-400 mb-4 group-hover:text-glow-300 transition-colors duration-300">
                    Venue Features
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {locationData.description.features.map((feature, index) => (
                      <motion.div 
                        key={index} 
                        className="flex items-center"
                        initial={{ opacity: 0, x: -10 }}
                        animate={locationInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                        transition={{ delay: 0.4 + (index * 0.1) }}
                        whileHover={{ x: 5, color: "#4ade80" }}
                      >
                        <span className="text-glow-400 mr-2">🌿</span>
                        <span className="text-forest-200 text-sm lg:text-base">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Google Maps Embed */}
              <motion.div 
                className="relative group"
                initial={{ opacity: 0, x: 50 }}
                animate={locationInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              >
                <div className="absolute -inset-1 bg-glow-gradient rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="relative bg-forest-900/50 backdrop-blur-sm border border-glow-400/30 rounded-2xl overflow-hidden shadow-glow/30">
                  <iframe
                    src={locationData.mapEmbed}
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-96 lg:h-[28rem] rounded-2xl"
                    title="Miyata Festival Location - The Royena Resort, Gazipur"
                  ></iframe>

                  {/* Map Overlay Info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-forest-950/80 backdrop-blur-sm border border-glow-400/30 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="text-glow-400 font-semibold text-sm">Festival Venue</h5>
                          <p className="text-forest-200 text-xs">The Royena Resort, Gazipur</p>
                        </div>
                        <div className="text-glow-400">
                          📍
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Decorative Element */}
            <motion.div 
              className="text-center mt-16 lg:mt-20"
              initial={{ opacity: 0, y: 30 }}
              animate={locationInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center space-x-4 bg-forest-900/40 backdrop-blur-sm px-8 py-4 rounded-full border border-glow-400/30">
                <span className="text-glow-400">🌲</span>
                <span className="text-forest-200 font-medium">Where nature meets celebration</span>
                <span className="text-glow-400">🌲</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Forest Divider */}
      <ForestSilhouetteDivider />

      {/* Contact Section */}
      <motion.section 
        ref={contactRef}
        className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-forest-950/90 via-forest-900/70 to-forest-800/60"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={contactInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-glow-gradient bg-clip-text text-transparent mb-6">
              Contact Us
            </h2>
            <div className="w-24 h-1 bg-glow-gradient rounded-full mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
              Get in touch with us for tickets, partnerships, or any questions about Miyata Festival.
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Left Column - Contact Form */}
            <motion.div 
              className="bg-forest-900/40 backdrop-blur-lg border border-glow-400/30 rounded-2xl p-8 lg:p-10 shadow-glow/20"
              initial={{ opacity: 0, x: -50 }}
              animate={contactInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h3 className="text-2xl lg:text-3xl font-bold text-glow-400 mb-8">Send us a Message</h3>
              
              <form className="space-y-6">
                {['name', 'email', 'message'].map((field, index) => (
                  <motion.div 
                    key={field}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={contactInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                  >
                    <label htmlFor={field} className="block text-forest-200 text-sm font-medium mb-2 capitalize">
                      {field === 'message' ? 'Message' : field === 'name' ? 'Full Name' : 'Email Address'}
                    </label>
                    {field === 'message' ? (
                      <motion.textarea
                        id={field}
                        name={field}
                        rows={5}
                        className="w-full px-4 py-3 bg-forest-800/50 border-2 border-forest-700/50 rounded-xl text-forest-100 placeholder-forest-400 focus:outline-none focus:border-glow-400 transition-all duration-300"
                        placeholder="Tell us about your inquiry..."
                        whileFocus={{ borderColor: "rgba(34, 197, 94, 0.8)" }}
                      />
                    ) : (
                      <motion.input
                        type={field === 'email' ? 'email' : 'text'}
                        id={field}
                        name={field}
                        className="w-full px-4 py-3 bg-forest-800/50 border-2 border-forest-700/50 rounded-xl text-forest-100 placeholder-forest-400 focus:outline-none focus:border-glow-400 transition-all duration-300"
                        placeholder={field === 'name' ? 'Enter your full name' : 'Enter your email address'}
                        whileFocus={{ borderColor: "rgba(34, 197, 94, 0.8)" }}
                      />
                    )}
                  </motion.div>
                ))}

                {/* Submit Button */}
                <motion.div 
                  className="pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={contactInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                >
                  <motion.button
                    type="submit"
                    className="w-full bg-glow-gradient text-forest-950 font-bold py-4 px-8 rounded-xl overflow-hidden"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 0 40px rgba(34, 197, 94, 0.4)"
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <span className="flex items-center justify-center">
                      Send Message
                      <span className="ml-2">✉️</span>
                    </span>
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>

            {/* Right Column - Contact Info & Social Media */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              animate={contactInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              
              {/* Contact Information */}
              <motion.div 
                className="bg-forest-900/40 backdrop-blur-lg border border-glow-400/30 rounded-2xl p-8 shadow-glow/20"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <h3 className="text-2xl font-bold text-glow-400 mb-6">Get in Touch</h3>
                
                <div className="space-y-4">
                  {[
                    { icon: "🌐", label: "Website", value: contactData.website, link: `https://${contactData.website}` },
                    { icon: "📧", label: "Email", value: contactData.email, link: `mailto:${contactData.email}` },
                    { icon: "📞", label: "Phone", value: contactData.phone, link: `tel:${contactData.phone}` }
                  ].map((contact, index) => (
                    <motion.div 
                      key={contact.label}
                      className="flex items-center"
                      initial={{ opacity: 0, x: 20 }}
                      animate={contactInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: "easeOut" }}
                    >
                      <span className="text-2xl mr-4">{contact.icon}</span>
                      <div>
                        <p className="text-forest-200 font-medium">{contact.label}</p>
                        <motion.a 
                          href={contact.link}
                          className="text-glow-400 hover:text-glow-300 transition-colors duration-300"
                          whileHover={{ scale: 1.05 }}
                          target={contact.label === 'Website' ? '_blank' : undefined}
                          rel={contact.label === 'Website' ? 'noopener noreferrer' : undefined}
                        >
                          {contact.value}
                        </motion.a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Social Media */}
              <motion.div 
                className="bg-forest-900/40 backdrop-blur-lg border border-glow-400/30 rounded-2xl p-8 shadow-glow/20"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <h3 className="text-2xl font-bold text-glow-400 mb-6">Follow Us</h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {contactData.socialMedia.map((social, index) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center p-4 bg-forest-800/30 rounded-xl border border-glow-400/20 hover:border-glow-400/50 transition-all duration-300"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={contactInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1, ease: "easeOut" }}
                      whileHover={{ 
                        scale: 1.05,
                        backgroundColor: "rgba(34, 197, 94, 0.1)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="text-3xl mb-2">
                        {social.icon}
                      </div>
                      <p className="text-forest-200 text-sm font-medium">
                        {social.name}
                      </p>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}