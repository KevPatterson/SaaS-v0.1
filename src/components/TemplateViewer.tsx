import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Edit3, Copy, Printer, Download, QrCode, Calendar, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TemplateViewerProps {
  isOpen: boolean;
  onClose: () => void;
  template: any;
  onEdit?: () => void;
  onDuplicate?: () => void;
  onPrint?: () => void;
}

const TemplateViewer: React.FC<TemplateViewerProps> = ({
  isOpen,
  onClose,
  template,
  onEdit,
  onDuplicate,
  onPrint
}) => {
  if (!isOpen || !template) return null;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'food':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      case 'retail':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
      case 'pharmacy':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'food': return 'Alimentación';
      case 'retail': return 'Retail';
      case 'pharmacy': return 'Farmacia';
      default: return 'General';
    }
  };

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
            className="relative w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {template.name}
                  </h2>
                  <div className="flex items-center space-x-3 mt-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(template.category)}`}>
                      {getCategoryName(template.category)}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {template.width}×{template.height}mm
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
              {/* Left Panel - Template Preview */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Vista Previa de la Etiqueta
                  </h3>
                  
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-8 flex items-center justify-center">
                    <div 
                      className="bg-white dark:bg-gray-900 border-2 border-gray-800 dark:border-gray-200 rounded p-6 relative shadow-lg"
                      style={{
                        width: `${Math.max(template.width * 3, 180)}px`,
                        height: `${Math.max(template.height * 3, 120)}px`,
                        minWidth: '180px',
                        minHeight: '120px'
                      }}
                    >
                      {/* Mock content based on template fields */}
                      <div className="h-full flex flex-col justify-between">
                        <div>
                          {template.fields?.includes('nombre') && (
                            <div className="font-bold text-gray-900 dark:text-white mb-2 text-sm">
                              PANADERÍA ARTESANAL
                            </div>
                          )}
                          {template.fields?.includes('descripcion') && (
                            <div className="text-gray-700 dark:text-gray-300 text-xs mb-1">
                              Croissant de Mantequilla
                            </div>
                          )}
                          {template.fields?.includes('ingredientes') && (
                            <div className="text-gray-600 dark:text-gray-400 text-xs">
                              Harina, mantequilla, levadura
                            </div>
                          )}
                        </div>
                        
                        <div className="flex justify-between items-end">
                          {template.fields?.includes('precio') && (
                            <div className="font-bold text-primary-600 text-lg">
                              $2.50
                            </div>
                          )}
                          {template.fields?.includes('codigo') && (
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              <QrCode className="h-8 w-8" />
                            </div>
                          )}
                        </div>
                        
                        {template.fields?.includes('fecha') && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
                            {new Date().toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                    Tamaño real: {template.width}×{template.height}mm
                  </div>
                </div>

                {/* Template Image Preview */}
                {template.preview && (
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">
                      Imagen de Referencia
                    </h4>
                    <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                      <img
                        src={template.preview}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Right Panel - Template Details */}
              <div className="space-y-6">
                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Descripción
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {template.description || 'Sin descripción disponible.'}
                  </p>
                </div>

                {/* Template Stats */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Estadísticas de Uso
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {template.uses || 0}
                      </div>
                      <div className="text-sm text-blue-700 dark:text-blue-300">
                        Veces utilizada
                      </div>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {template.fields?.length || 0}
                      </div>
                      <div className="text-sm text-green-700 dark:text-green-300">
                        Campos dinámicos
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dynamic Fields */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Campos Dinámicos
                  </h3>
                  <div className="space-y-2">
                    {template.fields?.length > 0 ? (
                      template.fields.map((field: string, index: number) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <Tag className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                          <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                            {field.replace('_', ' ')}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                            {`{${field}}`}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 dark:text-gray-400 text-sm italic">
                        No hay campos dinámicos configurados
                      </p>
                    )}
                  </div>
                </div>

                {/* Template Metadata */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Información Adicional
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Última modificación:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {template.lastUsed || 'Nunca'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Dimensiones:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {template.width}×{template.height}mm
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Categoría:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {getCategoryName(template.category)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-800">
              <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Plantilla creada • {template.fields?.length || 0} campos dinámicos
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={onDuplicate}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
                  >
                    <Copy className="h-4 w-4" />
                    <span>Duplicar</span>
                  </button>
                  
                  <button
                    onClick={onPrint}
                    className="flex items-center space-x-2 px-4 py-2 bg-secondary-600 hover:bg-secondary-700 text-white rounded-lg font-medium transition-colors"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Imprimir</span>
                  </button>
                  
                  <Link
                    to={`/editor/${template.id}`}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
                  >
                    <Edit3 className="h-4 w-4" />
                    <span>Editar</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default TemplateViewer;