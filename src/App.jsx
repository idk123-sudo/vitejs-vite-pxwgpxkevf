
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone, MapPin, Clock, Facebook,
  Star, ArrowRight, Menu, X, Camera, Quote, Heart,
  CheckCircle, AlertTriangle, ExternalLink, Plus, Minus, Maximize2, Search,
  Award, Utensils, GlassWater, Wine, Users, ChefHat, Leaf, Instagram, Wifi
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [likedReviews, setLikedReviews] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [showHours, setShowHours] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const reviewsRef = useRef(null);
  const contactRef = useRef(null);
  const hoursRef = useRef(null);

  const galleryImages = [
    'https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/17cc0071d-c07d-4c98-ab39-fa891178b3c0.png',
    'https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/1616db371-c15d-47cb-8073-24aa1bb66eb8.png',
    'https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/15f04588a-905b-4132-9fcd-c3cbf23d7609.png',
    'https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/1a8ebf947-8975-46d7-b258-d6ebad22e48f.png',
    'https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/1b3a84e07-b659-4aec-91fc-5504a7134afc.png'
  ];

  const reviews = [
    {
      id: 1,
      name: "María González",
      rating: 5,
      date: "Hace 2 semanas",
      text: "¡Un lugar increíble! El ambiente tropical te transporta a otro mundo. Las copas son espectaculares y el personal super amable.",
      photos: [],
      type: "Cliente Habitual"
    },
    {
      id: 2,
      name: "Carlos Ruiz",
      rating: 5,
      date: "Hace 1 mes",
      text: "El mejor bar de Berja sin duda. Los cócteles son de otro nivel y la decoración es preciosa. Volveré seguro.",
      photos: [],
      type: "Guía Local"
    },
    {
      id: 3,
      name: "Laura Martínez",
      rating: 5,
      date: "Hace 3 semanas",
      text: "Ambiente relajado y música perfecta para pasar una buena noche. Las tapas son deliciosas y los precios muy razonables.",
      photos: [],
      type: "Cliente Habitual"
    },
    {
      id: 4,
      name: "Antonio Fernández",
      rating: 5,
      date: "Hace 2 meses",
      text: "Sitio estupendo para tomar algo con amigos. El trato es excelente y tienen una carta de cócteles muy variada.",
      photos: [],
      type: "Guía Local"
    },
    {
      id: 5,
      name: "Elena Torres",
      rating: 5,
      date: "Hace 1 semana",
      text: "Me encanta la decoración tropical. Es como estar de vacaciones. Los mojitos son los mejores que he probado.",
      photos: [],
      type: "Cliente Habitual"
    }
  ];

  const menuItems = {
    "Cócteles": [
      "Mojito Clásico",
      "Mojito de Fresa",
      "Piña Colada",
      "Daiquiri",
      "Margarita",
      "Cuba Libre",
      "Gin Tonic Premium",
      "Aperol Spritz",
      "Blue Lagoon",
      "Sex on the Beach"
    ],
    "Cervezas": [
      "Estrella Galicia",
      "Mahou 5 Estrellas",
      "Corona Extra",
      "Heineken",
      "Alhambra Reserva",
      "Cerveza Artesanal IPA"
    ],
    "Tapas": [
      "Patatas Bravas",
      "Croquetas de Jamón",
      "Calamares a la Romana",
      "Papas Aliñás",
      "Ensaladilla Rusa",
      "Tortilla Española",
      "Jamón Ibérico",
      "Queso Manchego",
      "Aceitunas Aliñás",
      "Gambas al Ajillo"
    ],
    "Raciones": [
      "Tabla de Quesos",
      "Tabla de Embutidos",
      "Nachos con Guacamole",
      "Alitas de Pollo",
      "Costillas BBQ",
      "Pulpo a la Gallega",
      "Sepia a la Plancha",
      "Champiñones al Ajillo"
    ],
    "Sin Alcohol": [
      "Refrescos Variados",
      "Zumos Naturales",
      "Agua Mineral",
      "Té Helado",
      "Smoothies de Frutas",
      "Virgin Mojito"
    ]
  };

  // Auto-rotate reviews
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Check if open based on current day and time
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTime = hour * 60 + minute;

      const openingHours = {
        0: { open: 12*60, close: 2*60 }, // Sunday
        1: { open: 18*60, close: 2*60 }, // Monday
        2: { open: 18*60, close: 2*60 }, // Tuesday
        3: { open: 18*60, close: 2*60 }, // Wednesday
        4: { open: 18*60, close: 3*60 }, // Thursday
        5: { open: 18*60, close: 3*60 }, // Friday
        6: { open: 12*60, close: 3*60 } // Saturday
      };

      if (openingHours[day]) {
        const hours = openingHours[day];
        if (hours.close < hours.open) {
          setIsOpen(currentTime >= hours.open || currentTime < hours.close);
        } else {
          setIsOpen(currentTime >= hours.open && currentTime < hours.close);
        }
      } else {
        setIsOpen(false);
      }
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  const scrollToHours = () => {
    setShowHours(true);
    setTimeout(() => {
      if (hoursRef.current) {
        hoursRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    setIsMenuOpen(false);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-teal-400 fill-teal-400' : 'text-gray-400'}`}
      />
    ));
  };

  const mapUrl = "https://www.google.com/maps/dir//Berja,+Almería";
  const whatsappUrl = "https://wa.link/atipicoberja";
  const facebookUrl = "https://www.facebook.com";
  const instagramUrl = "https://www.instagram.com";

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const openImageModal = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const toggleLike = (reviewId) => {
    setLikedReviews(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % reviews.length);
  };

  const filteredMenuItems = () => {
    if (!searchQuery.trim()) {
      return menuItems;
    }
    const query = searchQuery.toLowerCase();
    const filtered = {};
    Object.entries(menuItems).forEach(([category, items]) => {
      const matchingItems = items.filter(item =>
        item.toLowerCase().includes(query)
      );
      if (matchingItems.length > 0) {
        filtered[category] = matchingItems;
      }
    });
    return filtered;
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const leafFloatAnimation = {
    y: [0, -15, 0],
    rotate: [0, 5, -5, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const pulseGlowAnimation = {
    boxShadow: [
      "0 0 20px rgba(45, 212, 191, 0.3)",
      "0 0 40px rgba(45, 212, 191, 0.6)",
      "0 0 20px rgba(45, 212, 191, 0.3)"
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-950 via-emerald-950 to-cyan-950 text-white font-sans overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={leafFloatAnimation}
          className="absolute top-20 left-10 w-16 h-16 opacity-10"
        >
          <Leaf className="w-full h-full text-teal-400" />
        </motion.div>
        <motion.div
          animate={{ ...leafFloatAnimation, delay: 1 }}
          className="absolute top-40 right-20 w-12 h-12 opacity-10"
        >
          <Leaf className="w-full h-full text-emerald-400" />
        </motion.div>
        <motion.div
          animate={{ ...leafFloatAnimation, delay: 2 }}
          className="absolute bottom-40 left-1/4 w-20 h-20 opacity-5"
        >
          <Leaf className="w-full h-full text-cyan-400" />
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="bg-teal-950/90 backdrop-blur-md fixed w-full z-50 border-b border-teal-500/30 shadow-lg shadow-teal-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <motion.button
              onClick={() => scrollToSection(heroRef)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-3xl font-bold tracking-wide text-teal-400 flex items-center gap-3"
            >
              <motion.img
                src="https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/1b3a84e07-b659-4aec-91fc-5504a7134afc.png"
                alt="Atípico Logo"
                className="w-12 h-12 drop-shadow-lg"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                Atípico
              </span>
            </motion.button>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Inicio', 'Quiénes Somos', 'Reseñas', 'Horarios', 'Contacto'].map((item, index) => (
                <motion.button
                  key={item}
                  whileHover={{ scale: 1.05, color: "#2dd4bf" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (item === 'Horarios') scrollToHours();
                    else scrollToSection([heroRef, aboutRef, reviewsRef, contactRef][index]);
                  }}
                  className="hover:text-teal-400 transition-colors font-medium relative group text-gray-300"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-teal-400 to-emerald-400 group-hover:w-full transition-all duration-300"></span>
                </motion.button>
              ))}
            </div>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-teal-400" />
              ) : (
                <Menu className="w-6 h-6 text-teal-400" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-teal-950/95 backdrop-blur-md border-t border-teal-500/30"
            >
              <div className="px-4 pt-2 pb-3 space-y-3">
                {['Inicio', 'Quiénes Somos', 'Reseñas', 'Horarios', 'Contacto'].map((item, index) => (
                  <motion.button
                    key={item}
                    whileHover={{ backgroundColor: 'rgba(45, 212, 191, 0.1)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (item === 'Horarios') scrollToHours();
                      else scrollToSection([heroRef, aboutRef, reviewsRef, contactRef][index]);
                    }}
                    className="block px-3 py-2 rounded-md hover:bg-teal-900/50 font-medium w-full text-left text-gray-300"
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-900/70 to-transparent z-10"></div>
        <motion.img
          src="https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/17cc0071d-c07d-4c98-ab39-fa891178b3c0.png"
          alt="Atípico Bar"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        />
        
        {/* Animated overlay particles */}
        <div className="absolute inset-0 z-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-teal-400/30 rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight,
                opacity: 0 
              }}
              animate={{ 
                y: [null, Math.random() * -100],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 3 + Math.random() * 2, 
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center px-4 max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <motion.img
              src="https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/1b3a84e07-b659-4aec-91fc-5504a7134afc.png"
              alt="Atípico Logo"
              className="w-24 h-24 mx-auto drop-shadow-2xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-wide bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent leading-tight drop-shadow-2xl"
          >
            Atípico
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-teal-100 mb-10 font-light drop-shadow-lg"
          >
            Bar & Cocktail Lounge en Berja, Almería
          </motion.p>

          {/* Status indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mb-8"
          >
            {isOpen ? (
              <motion.div 
                className="inline-flex items-center px-6 py-3 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 backdrop-blur-sm"
                animate={pulseGlowAnimation}
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Abierto ahora</span>
              </motion.div>
            ) : (
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 backdrop-blur-sm">
                <AlertTriangle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Cerrado</span>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 40px -5px rgba(45, 212, 191, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-4 px-10 rounded-full transition-all text-lg shadow-2xl shadow-teal-500/30"
            >
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                Reservar Mesa
              </div>
            </motion.a>
            
            <motion.button
              onClick={() => setIsMenuModalOpen(true)}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 40px -5px rgba(45, 212, 191, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-teal-950 font-semibold py-4 px-10 rounded-full transition-all text-lg shadow-xl backdrop-blur-sm"
            >
              <div className="flex items-center">
                <Utensils className="w-5 h-5 mr-2" />
                Ver Menú
              </div>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-teal-400/50 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-3 bg-teal-400 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} id="about" className="py-24 bg-gradient-to-b from-teal-950 to-emerald-950 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants} 
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent"
            >
              <Users className="w-10 h-10 inline mr-3 text-teal-400" />
              Quiénes Somos
            </motion.h2>
            <motion.p 
              variants={itemVariants} 
              className="text-teal-200/70 max-w-3xl mx-auto font-light text-lg"
            >
              Descubre nuestra historia, valores y compromiso con la excelencia
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-gradient-to-br from-teal-900/50 to-emerald-900/50 p-8 rounded-2xl shadow-2xl border border-teal-500/20 backdrop-blur-sm">
                <div className="flex items-start mb-6">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <ChefHat className="text-teal-400 w-10 h-10 mr-4" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-teal-400">Nuestra Historia</h3>
                    <p className="text-teal-100/70 font-light leading-relaxed">
                      Atípico nació en Berja con la visión de crear un espacio único donde la tradición 
                      se encuentra con la innovación. Un lugar donde cada cóctel cuenta una historia 
                      y cada visita se convierte en una experiencia memorable.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-900/50 to-emerald-900/50 p-8 rounded-2xl shadow-2xl border border-teal-500/20 backdrop-blur-sm">
                <div className="flex items-start mb-6">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Leaf className="text-emerald-400 w-10 h-10 mr-4" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-emerald-400">Nuestro Compromiso</h3>
                    <p className="text-teal-100/70 font-light leading-relaxed">
                      Utilizamos ingredientes frescos y de calidad premium para crear cócteles 
                      excepcionales. Nuestro equipo de bartenders está constantemente innovando 
                      para sorprenderte con nuevas creaciones.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <motion.div 
                className="relative rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/1616db371-c15d-47cb-8073-24aa1bb66eb8.png"
                  alt="Atípico Interior"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Más que un bar, una experiencia</h3>
                  <p className="text-teal-100/70 font-light">
                    Un espacio donde la música, la decoración y el ambiente se fusionan perfectamente.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: Award, title: "Calidad Premium", desc: "Ingredientes seleccionados y recetas exclusivas" },
              { icon: Users, title: "Ambiente Único", desc: "Un espacio diseñado para crear momentos inolvidables" },
              { icon: Wine, title: "Cócteles Artesanales", desc: "Cada bebida es una obra de arte" }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="text-center p-6 bg-gradient-to-b from-teal-900/30 to-emerald-900/30 rounded-2xl border border-teal-500/20 backdrop-blur-sm"
                whileHover={{ 
                  scale: 1.05, 
                  borderColor: "rgba(45, 212, 191, 0.5)",
                  boxShadow: "0 10px 40px rgba(45, 212, 191, 0.2)"
                }}
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <feature.icon className="w-12 h-12 text-teal-400 mx-auto mb-4" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-teal-400">{feature.title}</h3>
                <p className="text-teal-100/60 font-light">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-gradient-to-b from-emerald-950 to-cyan-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-cyan-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants} 
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent"
            >
              <Camera className="w-10 h-10 inline mr-3 text-teal-400" />
              Galería
            </motion.h2>
            <motion.p 
              variants={itemVariants} 
              className="text-teal-200/70 max-w-2xl mx-auto font-light"
            >
              Descubre nuestro espacio a través de nuestras imágenes
            </motion.p>
          </motion.div>

          {/* Auto-scrolling gallery */}
          <div className="overflow-hidden relative">
            <motion.div
              className="flex space-x-6"
              animate={{ x: [0, -galleryImages.length * 320] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: galleryImages.length * 5,
                  ease: "linear"
                }
              }}
            >
              {[...galleryImages, ...galleryImages].map((img, index) => (
                <motion.div
                  key={`${index}-${img}`}
                  className="w-72 h-64 overflow-hidden shadow-2xl flex-shrink-0 cursor-pointer relative group rounded-xl"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openImageModal(img)}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950/70 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="w-8 h-8 text-white drop-shadow" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section ref={reviewsRef} id="reviews" className="py-24 bg-gradient-to-b from-cyan-950 to-teal-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-teal-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants} 
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent"
            >
              <Quote className="w-10 h-10 inline mr-3 text-teal-400" />
              Reseñas
            </motion.h2>
            <motion.p 
              variants={itemVariants} 
              className="text-teal-200/70 max-w-2xl mx-auto font-light"
            >
              Descubre lo que nuestros clientes dicen sobre nosotros
            </motion.p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                initial={{ opacity: 0, x: 300, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -300, scale: 0.9 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="bg-gradient-to-br from-teal-900/50 to-emerald-900/50 p-8 rounded-2xl shadow-2xl border border-teal-500/20 backdrop-blur-sm"
              >
                <div className="flex items-start mb-6">
                  <div className="mr-6">
                    <motion.div 
                      className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {reviews[activeReview].name.charAt(0)}
                    </motion.div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{reviews[activeReview].name}</h3>
                    <div className="flex items-center mt-2">
                      {renderStars(reviews[activeReview].rating)}
                      <span className="ml-3 text-sm text-teal-200/60">{reviews[activeReview].date}</span>
                    </div>
                    {reviews[activeReview].type && (
                      <span className="inline-block mt-2 text-xs bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-3 py-1.5 rounded-full font-medium">
                        {reviews[activeReview].type}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-teal-100/80 mb-8 leading-relaxed text-lg font-light">
                  {reviews[activeReview].text}
                </p>

                <div className="flex justify-between items-center pt-6 border-t border-teal-500/20">
                  <div className="flex space-x-6">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleLike(reviews[activeReview].id)}
                      className="text-teal-200/60 transition-colors"
                    >
                      <Heart
                        className={`w-6 h-6 ${likedReviews.has(reviews[activeReview].id) ? 'text-teal-400 fill-teal-400' : ''}`}
                      />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={nextReview}
                      className="text-teal-200/60 transition-colors"
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Hours Section */}
      <section ref={hoursRef} id="hours" className="py-24 bg-gradient-to-b from-teal-950 to-emerald-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-emerald-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants} 
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent"
            >
              <Clock className="w-10 h-10 inline mr-3 text-teal-400" />
              Horarios
            </motion.h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-teal-900/50 to-emerald-900/50 p-8 rounded-2xl shadow-2xl border border-teal-500/20 backdrop-blur-sm text-center"
            >
              <div className="mb-8">
                {isOpen ? (
                  <motion.div 
                    className="inline-flex items-center px-6 py-3 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-lg font-semibold"
                    animate={pulseGlowAnimation}
                  >
                    <CheckCircle className="w-6 h-6 mr-2" />
                    Abierto ahora
                  </motion.div>
                ) : (
                  <div className="inline-flex items-center px-6 py-3 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 text-lg font-semibold">
                    <AlertTriangle className="w-6 h-6 mr-2" />
                    Cerrado
                  </div>
                )}
              </div>

              <div className="space-y-4 text-lg">
                {[
                  { day: "Lunes", hours: "18:00 - 02:00" },
                  { day: "Martes", hours: "18:00 - 02:00" },
                  { day: "Miércoles", hours: "18:00 - 02:00" },
                  { day: "Jueves", hours: "18:00 - 03:00" },
                  { day: "Viernes", hours: "18:00 - 03:00" },
                  { day: "Sábado", hours: "12:00 - 03:00" },
                  { day: "Domingo", hours: "12:00 - 02:00" }
                ].map((schedule, index) => (
                  <motion.div 
                    key={schedule.day}
                    className="flex justify-between border-b border-teal-500/20 pb-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ backgroundColor: "rgba(45, 212, 191, 0.1)" }}
                  >
                    <span className="font-medium text-teal-100/80">{schedule.day}</span>
                    <span className="font-bold text-teal-400">{schedule.hours}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 text-sm text-teal-400/70 italic">
                *El horario podría cambiar durante fechas festivas
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} id="contact" className="py-24 bg-gradient-to-b from-emerald-950 to-teal-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-cyan-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants} 
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent"
            >
              <MapPin className="w-10 h-10 inline mr-3 text-teal-400" />
              Contacto
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div variants={itemVariants} className="space-y-10">
              {[
                { icon: MapPin, title: "Dirección", content: "Berja, Almería\n04760 España" },
                { icon: Phone, title: "Teléfono", content: "+34 600 000 000" },
                { icon: Wifi, title: "Servicios", content: "WiFi Gratis\nAire Acondicionado\nTerraza" }
              ].map((info, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start space-x-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  >
                    <info.icon className="text-teal-400 w-10 h-10 mt-1 flex-shrink-0" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-teal-400">{info.title}</h3>
                    <p className="text-teal-100/70 text-lg font-light whitespace-pre-line">{info.content}</p>
                  </div>
                </motion.div>
              ))}

              <div className="flex space-x-6 pt-6">
                {[
                  { icon: Facebook, url: facebookUrl },
                  { icon: Instagram, url: instagramUrl }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, color: "#2dd4bf" }}
                    whileTap={{ scale: 0.9 }}
                    className="text-teal-200/60 hover:text-teal-400 transition-colors"
                  >
                    <social.icon className="w-8 h-8" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="text-center w-full">
                <h3 className="text-2xl font-bold mb-6 text-teal-400">Ubicación</h3>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full h-64 bg-gradient-to-br from-teal-900/50 to-emerald-900/50 rounded-2xl cursor-pointer hover:opacity-90 transition-opacity shadow-2xl border border-teal-500/20 flex items-center justify-center"
                  >
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-teal-400 mx-auto mb-4" />
                      <p className="text-teal-100/70">Ver en Google Maps</p>
                      <ExternalLink className="w-5 h-5 text-teal-400 mx-auto mt-2" />
                    </div>
                  </motion.div>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-950 py-12 border-t border-teal-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-6"
          >
            <motion.img
              src="https://image.qwenlm.ai/public_source/2c3c6fbc-a2ae-4979-aff3-b91fad3912fb/1b3a84e07-b659-4aec-91fc-5504a7134afc.png"
              alt="Atípico Logo"
              className="w-16 h-16"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
          
          <p className="text-teal-100/60 text-lg font-light">
            © {new Date().getFullYear()} Atípico Bar. Todos los derechos reservados.
          </p>
          <p className="text-sm text-teal-100/40 mt-2 font-light">
            Berja, Almería, España
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex justify-center space-x-4"
          >
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold py-2 px-6 rounded-full text-sm"
            >
              <Phone className="w-4 h-4 inline mr-2" />
              Contactar
            </motion.a>
          </motion.div>
        </div>
      </footer>

      {/* Menu Modal */}
      <AnimatePresence>
        {isMenuModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-teal-950/95 z-50 flex items-center justify-center p-4 backdrop-blur-md"
            onClick={() => setIsMenuModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              className="bg-gradient-to-br from-teal-900 to-emerald-900 rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-teal-500/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-teal-400 tracking-wide flex items-center">
                  <Utensils className="w-8 h-8 mr-3" />
                  Nuestro Menú
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(45, 212, 191, 0.2)' }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMenuModalOpen(false)}
                  className="text-teal-200/60 hover:text-teal-400 transition-colors p-2 rounded-full"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Search Input */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-teal-200/60 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar en el menú..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 bg-teal-800/50 border border-teal-500/30 rounded-full text-white placeholder-teal-200/60 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 transition-all w-full text-lg"
                />
              </div>

              <div className="space-y-6">
                {Object.entries(filteredMenuItems()).map(([category, items]) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-teal-800/30 rounded-xl p-4 border border-teal-500/20"
                  >
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(45, 212, 191, 0.1)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleCategory(category)}
                      className="flex justify-between items-center w-full text-left p-2 rounded-lg"
                    >
                      <h3 className="text-xl font-bold text-teal-400 mb-2">
                        {category}
                      </h3>
                      {expandedCategory === category ? (
                        <Minus className="w-5 h-5 text-teal-400" />
                      ) : (
                        <Plus className="w-5 h-5 text-teal-400" />
                      )}
                    </motion.button>

                    <AnimatePresence>
                      {expandedCategory === category && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                            {items.map((item, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-gradient-to-r from-teal-800/50 to-emerald-800/50 p-3 rounded-lg hover:from-teal-700/50 hover:to-emerald-700/50 transition-all border border-teal-500/20"
                              >
                                <span className="text-white font-medium">{item}</span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}

                {searchQuery.trim() && Object.keys(filteredMenuItems()).length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-8 text-teal-200/60"
                  >
                    <Award className="w-12 h-12 mx-auto mb-4 text-teal-400/40" />
                    <p className="text-lg">No se encontraron productos que coincidan con "{searchQuery}"</p>
                    <p className="text-sm mt-2">Prueba con otra búsqueda</p>
                  </motion.div>
                )}
              </div>

              <div className="mt-8 text-center">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 40px -5px rgba(45, 212, 191, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-teal-500/30"
                >
                  <div className="flex items-center justify-center">
                    <Phone className="w-5 h-5 mr-2" />
                    Reservar Mesa Ahora
                  </div>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-teal-950/95 z-50 flex items-center justify-center p-4 backdrop-blur-md"
            onClick={closeImageModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-6xl max-h-[90vh] bg-teal-900/20 backdrop-blur-sm rounded-2xl overflow-hidden border border-teal-500/30"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Galería ampliada"
                className="max-w-full max-h-full object-contain"
              />
              <motion.button
                whileHover={{ backgroundColor: 'rgba(45, 212, 191, 0.3)' }}
                whileTap={{ scale: 0.9 }}
                onClick={closeImageModal}
                className="absolute top-4 right-4 text-white hover:text-teal-400 p-2 bg-teal-950/50 rounded-full backdrop-blur-sm border border-teal-500/30"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;