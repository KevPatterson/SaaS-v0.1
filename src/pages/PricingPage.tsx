import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, X, Star, Zap, Crown } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PricingPage: React.FC = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'para siempre',
      description: 'Perfecto para empezar',
      icon: <Star className="h-6 w-6" />,
      color: 'gray',
      features: [
        { text: '1 plantilla personalizada', included: true },
        { text: 'Editor básico drag & drop', included: true },
        { text: 'Exportar como PDF', included: true },
        { text: 'Códigos QR básicos', included: true },
        { text: 'Soporte por email', included: true },
        { text: 'Historial de etiquetas', included: false },
        { text: 'Impresión directa', included: false },
        { text: 'Códigos de barras', included: false },
        { text: 'Plantillas premium', included: false },
        { text: 'API acceso', included: false },
      ],
      cta: 'Empezar Gratis',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$19',
      period: '/mes',
      description: 'Para negocios en crecimiento',
      icon: <Zap className="h-6 w-6" />,
      color: 'primary',
      features: [
        { text: 'Plantillas ilimitadas', included: true },
        { text: 'Editor avanzado completo', included: true },
        { text: 'Exportar PDF + imprimir directo', included: true },
        { text: 'Códigos QR y de barras', included: true },
        { text: 'Historial completo', included: true },
        { text: 'Impresión en lote', included: true },
        { text: '50+ plantillas premium', included: true },
        { text: 'Soporte prioritario', included: true },
        { text: 'Integración con impresoras', included: true },
        { text: 'API básica', included: false },
      ],
      cta: 'Iniciar Prueba Gratis',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$79',
      period: '/mes',
      description: 'Para equipos y cadenas',
      icon: <Crown className="h-6 w-6" />,
      color: 'accent',
      features: [
        { text: 'Todo de Pro incluido', included: true },
        { text: 'Usuarios ilimitados', included: true },
        { text: 'Gestión de equipos', included: true },
        { text: 'API completa', included: true },
        { text: 'Integraciones personalizadas', included: true },
        { text: 'Soporte dedicado 24/7', included: true },
        { text: 'Onboarding personalizado', included: true },
        { text: 'SLA garantizado', included: true },
        { text: 'Facturación centralizada', included: true },
        { text: 'Reportes avanzados', included: true },
      ],
      cta: 'Contactar Ventas',
      popular: false,
    },
  ];

  const faqs = [
    {
      question: '¿Puedo cambiar de plan en cualquier momento?',
      answer: 'Sí, puedes actualizar o degradar tu plan cuando quieras. Los cambios se aplican inmediatamente y se facturan de forma proporcional.',
    },
    {
      question: '¿Qué impresoras son compatibles?',
      answer: 'Funciona con todas las impresoras térmicas principales: Zebra, Brother, Rollo, Dymo, Bixolon y más. También puedes exportar como PDF para cualquier impresora.',
    },
    {
      question: '¿Hay límite en las etiquetas que puedo imprimir?',
      answer: 'No hay límites en la cantidad de etiquetas que puedes crear o imprimir. Solo limitamos el número de plantillas en el plan gratuito.',
    },
    {
      question: '¿Ofrecen soporte técnico?',
      answer: 'Sí, todos los planes incluyen soporte. Pro tiene soporte prioritario y Enterprise incluye soporte dedicado 24/7.',
    },
    {
      question: '¿Puedo usar mi propio logo y colores?',
      answer: 'Absolutamente. El editor te permite subir tus propios logos, usar tus colores de marca y personalizar completamente el diseño.',
    },
    {
      question: '¿Los datos están seguros?',
      answer: 'Sí, utilizamos encriptación de nivel bancario y copias de seguridad automáticas. Tus diseños están seguros en la nube.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Precios simples y transparentes
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Elige el plan perfecto para tu negocio. Comienza gratis y actualiza cuando necesites más funciones.
            </p>
            <div className="bg-secondary-100 text-secondary-800 px-4 py-2 rounded-full inline-block">
              ✨ Prueba gratis por 14 días en todos los planes
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl shadow-xl border-2 ${
                  plan.popular 
                    ? 'border-primary-500 scale-105' 
                    : 'border-gray-200'
                } p-8 hover:shadow-2xl transition-all duration-200`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Más Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center ${
                    plan.color === 'primary' ? 'bg-primary-100 text-primary-600' :
                    plan.color === 'accent' ? 'bg-accent-100 text-accent-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-secondary-500 mr-3 flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-gray-300 mr-3 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${
                        feature.included ? 'text-gray-700' : 'text-gray-400'
                      }`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to={plan.name === 'Enterprise' ? '/contact' : '/register'}
                  className={`w-full py-3 px-4 rounded-lg font-semibold text-center transition-all duration-200 block ${
                    plan.popular
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-xl text-gray-600">
              Respuestas a las dudas más comunes sobre nuestros planes
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-md"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              ¿Listo para empezar?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Únete a miles de negocios que ya están creando etiquetas profesionales.
              Sin compromisos, cancela cuando quieras.
            </p>
            <Link
              to="/register"
              className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 hover:scale-105 inline-block"
            >
              Empezar Gratis Ahora
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PricingPage;