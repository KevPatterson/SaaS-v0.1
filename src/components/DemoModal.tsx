import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, RotateCcw, Printer, Type, QrCode, Palette, Download } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  const demoSteps = [
    {
      title: "1. Selecciona una plantilla",
      description: "Elige entre nuestras plantillas prediseñadas o crea una desde cero",
      action: "Plantilla de Panadería seleccionada",
      preview: "https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1"
    },
    {
      title: "2. Personaliza con el editor",
      description: "Arrastra y suelta elementos, cambia textos, colores y tamaños",
      action: "Editando texto del producto",
      preview: "https://images.pexels.com/photos/4113086/pexels-photo-4113086.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1"
    },
    {
      title: "3. Agrega códigos QR",
      description: "Conecta tus productos con menús digitales o información adicional",
      action: "Código QR generado automáticamente",
      preview: "https://images.pexels.com/photos/6191416/pexels-photo-6191416.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1"
    },
    {
      title: "4. Vista previa en tiempo real",
      description: "Ve exactamente cómo se verá tu etiqueta antes de imprimir",
      action: "Vista previa actualizada",
      preview: "https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1"
    },
    {
      title: "5. Imprime o exporta",
      description: "Imprime directamente o exporta como PDF para usar más tarde",
      action: "¡Etiqueta lista para imprimir!",
      preview: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1"
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (autoPlay && isPlaying) {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= demoSteps.length - 1) {
            setIsPlaying(false);
            setAutoPlay(false);
            return 0;
          }
          return prev + 1;
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [autoPlay, isPlaying, demoSteps.length]);

  const handlePlay = () => {
    setIsPlaying(true);
    setAutoPlay(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
    setAutoPlay(false);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setAutoPlay(false);
  };

  const handleStepClick = (index: number) => {
    setCurrentStep(index);
    setIsPlaying(false);
    setAutoPlay(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="flex min-h-full items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-6xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Demo Interactivo
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mt-1">
                  Descubre cómo crear etiquetas profesionales en minutos
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Cerrar demo"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
              {/* Left Panel - Steps */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={isPlaying ? handlePause : handlePlay}
                    className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Reiniciar</span>
                  </button>
                </div>

                {/* Steps List */}
                <div className="space-y-4">
                  {demoSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0.6 }}
                      animate={{ 
                        opacity: index === currentStep ? 1 : 0.6,
                        scale: index === currentStep ? 1.02 : 1
                      }}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        index === currentStep
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-400'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                      onClick={() => handleStepClick(index)}
                    >
                      <h3 className={`font-semibold mb-2 ${
                        index === currentStep 
                          ? 'text-primary-900 dark:text-primary-100' 
                          : 'text-gray-900 dark:text-gray-100'
                      }`}>
                        {step.title}
                      </h3>
                      <p className={`text-sm ${
                        index === currentStep 
                          ? 'text-primary-700 dark:text-primary-300' 
                          : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        {step.description}
                      </p>
                      {index === currentStep && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-3 flex items-center space-x-2 text-sm font-medium text-secondary-600 dark:text-secondary-400"
                        >
                          <div className="w-2 h-2 bg-secondary-500 rounded-full animate-pulse"></div>
                          <span>{step.action}</span>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right Panel - Preview */}
              <div className="space-y-6">
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Vista Previa del Editor
                  </h3>
                  
                  {/* Mock Editor Interface */}
                  <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                    {/* Toolbar */}
                    <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                      <div className="flex items-center space-x-2">
                        <Type className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        <QrCode className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        <Palette className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Download className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        <Printer className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                      </div>
                    </div>

                    {/* Canvas Area */}
                    <div className="p-6 bg-gray-50 dark:bg-gray-800">
                      <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white dark:bg-gray-900 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 mx-auto"
                        style={{ width: '200px', height: '120px' }}
                      >
                        {/* Mock Label Content */}
                        <div className="h-full flex flex-col justify-between">
                          <div>
                            <div className="text-xs font-bold text-gray-900 dark:text-white mb-1">
                              PANADERÍA ARTESANAL
                            </div>
                            <div className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                              {currentStep >= 1 ? 'Croissant de Mantequilla' : 'Producto'}
                            </div>
                          </div>
                          <div className="flex justify-between items-end">
                            <div className="text-lg font-bold text-primary-600">
                              $2.50
                            </div>
                            {currentStep >= 2 && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                              >
                                <QrCode className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Features Highlight */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-secondary-50 dark:bg-secondary-900/20 p-4 rounded-lg">
                    <div className="text-secondary-600 dark:text-secondary-400 mb-2">
                      <Type className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                      Editor Visual
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Drag & drop intuitivo
                    </p>
                  </div>
                  <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
                    <div className="text-primary-600 dark:text-primary-400 mb-2">
                      <QrCode className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                      Códigos QR
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Generación automática
                    </p>
                  </div>
                  <div className="bg-accent-50 dark:bg-accent-900/20 p-4 rounded-lg">
                    <div className="text-accent-600 dark:text-accent-400 mb-2">
                      <Printer className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                      Impresión Directa
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Compatible con todas
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                    <div className="text-gray-600 dark:text-gray-400 mb-2">
                      <Download className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                      Exportar PDF
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Listo para imprimir
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-800">
              <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                <div className="text-center sm:text-left">
                  <p className="text-gray-600 dark:text-gray-300">
                    ¿Listo para crear tus propias etiquetas?
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
                  >
                    Cerrar
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      window.location.href = '/register';
                    }}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                  >
                    Empezar Gratis
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default DemoModal;