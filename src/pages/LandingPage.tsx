import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Printer, Palette, Zap, Shield, Star, Check, ArrowRight, QrCode, Barcode as Barcode3, Smartphone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';

const LandingPage: React.FC = () => {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const features = [
    {
      icon: <Palette className="h-6 w-6" />,
      title: 'Editor Visual Drag & Drop',
      description: 'Diseña etiquetas como un profesional con nuestro editor tipo Canva. Sin experiencia de diseño requerida.'
    },
    {
      icon: <Printer className="h-6 w-6" />,
      title: 'Compatible con Cualquier Impresora',
      description: 'Funciona con Zebra, Brother, Rollo y más. Sin software ni drivers adicionales.'
    },
    {
      icon: <QrCode className="h-6 w-6" />,
      title: 'Códigos QR y de Barras',
      description: 'Genera códigos automáticamente. Conecta el mundo físico con el digital.'
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Campos Dinámicos',
      description: 'Plantillas inteligentes con campos {nombre}, {precio} que se rellenan automáticamente.'
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: '100% Web',
      description: 'Accede desde cualquier dispositivo. Sin instalaciones, sin complicaciones.'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Seguro y Confiable',
      description: 'Tus diseños se guardan en la nube. Acceso seguro y respaldos automáticos.'
    }
  ];

  const testimonials = [
    {
      name: 'María González',
      business: 'Panadería La Esperanza',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      text: 'Antes tardaba horas haciendo etiquetas en Word. Ahora creo 50 etiquetas en 5 minutos.',
      rating: 5
    },
    {
      name: 'Carlos Rodríguez',
      business: 'Food Truck El Sabor',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      text: 'Los códigos QR han revolucionado mi negocio. Los clientes ven el menú completo escaneando la etiqueta.',
      rating: 5
    },
    {
      name: 'Ana Martínez',
      business: 'Farmacia Central',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      text: 'Perfect para medicamentos. Las etiquetas salen perfectas y cumplen con todas las regulaciones.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Etiquetas <span className="text-primary-600">Profesionales</span> para tu Negocio
              </h1>
              <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Crea, personaliza e imprime etiquetas térmicas con nuestro editor visual. 
                Compatible con cualquier impresora, códigos QR incluidos.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 hover:scale-105 flex items-center justify-center"
                >
                  Empezar Gratis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <button
                  onClick={() => setShowDemoModal(true)}
                  className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white dark:border-primary-400 dark:text-primary-400 dark:hover:bg-primary-400 dark:hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200"
                >
                  Ver Demo
                </button>
              </div>
              <div className="mt-6 flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Check className="h-4 w-4 text-secondary-500 mr-2" />
                <span>Sin tarjeta de crédito • Configuración en 2 minutos</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-6 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Editor ThermalPrint</span>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded border-2 border-dashed border-gray-300 dark:border-gray-600 p-4 text-center">
                    <div className="border-2 border-gray-800 dark:border-gray-200 rounded p-2 inline-block">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">PANADERÍA ARTESANAL</div>
                      <div className="text-sm text-gray-700 dark:text-gray-300">Croissant de Mantequilla</div>
                      <div className="text-xl font-bold text-primary-600">$2.50</div>
                      <div className="mt-2">
                        <Barcode3 className="h-8 w-16 mx-auto text-gray-600 dark:text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                  ✨ Arrastra, edita y personaliza en tiempo real
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Todo lo que necesitas para crear etiquetas perfectas
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Herramientas profesionales diseñadas específicamente para panaderías, 
              restaurantes, food trucks y comercios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Más de 1,000 negocios confían en nosotros
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Descubre cómo ThermalPrint Pro está transformando negocios como el tuyo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.business}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 dark:bg-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              ¿Listo para profesionalizar tus etiquetas?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Únete a miles de negocios que ya están creando etiquetas profesionales 
              en minutos, no en horas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 hover:scale-105"
              >
                Empezar Gratis Ahora
              </Link>
              <Link
                to="/pricing"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200"
              >
                Ver Precios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Demo Modal */}
      <DemoModal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} />
    </div>
  );
};

export default LandingPage;