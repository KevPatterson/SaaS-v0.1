import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Save, Eye, AlertCircle, Check } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

interface TemplateFormProps {
  isOpen: boolean;
  onClose: () => void;
  template?: any;
  mode: 'create' | 'edit';
}

interface FormData {
  name: string;
  category: 'food' | 'retail' | 'pharmacy' | 'general';
  description: string;
  width: number;
  height: number;
  fields: string[];
}

interface FormErrors {
  name?: string;
  category?: string;
  description?: string;
  width?: string;
  height?: string;
  fields?: string;
}

const TemplateForm: React.FC<TemplateFormProps> = ({ isOpen, onClose, template, mode }) => {
  const { addTemplate, updateTemplate, addActivity } = useAuthStore();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    category: 'food',
    description: '',
    width: 50,
    height: 30,
    fields: []
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [newField, setNewField] = useState('');

  // Predefined field options
  const fieldOptions = [
    { value: 'nombre', label: 'Nombre del producto' },
    { value: 'precio', label: 'Precio' },
    { value: 'fecha', label: 'Fecha' },
    { value: 'codigo', label: 'Código' },
    { value: 'descripcion', label: 'Descripción' },
    { value: 'categoria', label: 'Categoría' },
    { value: 'peso', label: 'Peso' },
    { value: 'ingredientes', label: 'Ingredientes' },
    { value: 'vencimiento', label: 'Fecha de vencimiento' },
    { value: 'lote', label: 'Número de lote' }
  ];

  // Size presets
  const sizePresets = [
    { name: 'Pequeña (40×25mm)', width: 40, height: 25 },
    { name: 'Estándar (50×30mm)', width: 50, height: 30 },
    { name: 'Grande (60×35mm)', width: 60, height: 35 },
    { name: 'Extra Grande (80×50mm)', width: 80, height: 50 }
  ];

  useEffect(() => {
    if (template && mode === 'edit') {
      setFormData({
        name: template.name || '',
        category: template.category || 'food',
        description: template.description || '',
        width: template.width || 50,
        height: template.height || 30,
        fields: template.fields || []
      });
    } else {
      // Reset form for create mode
      setFormData({
        name: '',
        category: 'food',
        description: '',
        width: 50,
        height: 30,
        fields: []
      });
    }
    setErrors({});
  }, [template, mode, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio';
    } else if (formData.name.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    } else if (formData.name.length > 50) {
      newErrors.name = 'El nombre no puede exceder 50 caracteres';
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es obligatoria';
    } else if (formData.description.length < 10) {
      newErrors.description = 'La descripción debe tener al menos 10 caracteres';
    } else if (formData.description.length > 200) {
      newErrors.description = 'La descripción no puede exceder 200 caracteres';
    }

    // Size validation
    if (formData.width < 20 || formData.width > 100) {
      newErrors.width = 'El ancho debe estar entre 20 y 100 mm';
    }
    if (formData.height < 15 || formData.height > 80) {
      newErrors.height = 'El alto debe estar entre 15 y 80 mm';
    }

    // Fields validation
    if (formData.fields.length === 0) {
      newErrors.fields = 'Debe agregar al menos un campo dinámico';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Por favor corrige los errores en el formulario');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const templateData = {
        ...formData,
        id: template?.id || Math.random().toString(36).substr(2, 9),
        lastUsed: new Date().toISOString().split('T')[0],
        uses: template?.uses || 0,
        preview: `https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1`,
        createdAt: template?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      if (mode === 'create') {
        addTemplate(templateData);
        addActivity({
          action: 'Creaste',
          item: `la plantilla "${formData.name}"`,
          type: 'create'
        });
        toast.success('Plantilla creada exitosamente');
      } else {
        updateTemplate(templateData);
        addActivity({
          action: 'Editaste',
          item: `la plantilla "${formData.name}"`,
          type: 'edit'
        });
        toast.success('Plantilla actualizada exitosamente');
      }

      onClose();
    } catch (error) {
      toast.error('Error al guardar la plantilla');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFieldAdd = (fieldValue: string) => {
    if (fieldValue && !formData.fields.includes(fieldValue)) {
      setFormData(prev => ({
        ...prev,
        fields: [...prev.fields, fieldValue]
      }));
      setNewField('');
    }
  };

  const handleFieldRemove = (fieldToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field !== fieldToRemove)
    }));
  };

  const handleSizePreset = (preset: typeof sizePresets[0]) => {
    setFormData(prev => ({
      ...prev,
      width: preset.width,
      height: preset.height
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose} />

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
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {mode === 'create' ? 'Crear Nueva Plantilla' : 'Editar Plantilla'}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                {mode === 'create' 
                  ? 'Configura los detalles de tu nueva plantilla de etiqueta'
                  : 'Modifica los detalles de tu plantilla existente'
                }
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Form Fields */}
              <div className="space-y-6">
                {/* Basic Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Información Básica
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Nombre de la plantilla *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors ${
                          errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                        placeholder="Ej: Etiqueta de Panadería Premium"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Categoría *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as any }))}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      >
                        <option value="food">Alimentación</option>
                        <option value="retail">Retail</option>
                        <option value="pharmacy">Farmacia</option>
                        <option value="general">General</option>
                      </select>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Descripción *
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors resize-none ${
                          errors.description ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                        placeholder="Describe para qué tipo de productos es esta plantilla..."
                      />
                      <div className="flex justify-between items-center mt-1">
                        {errors.description ? (
                          <p className="text-sm text-red-600 dark:text-red-400 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.description}
                          </p>
                        ) : (
                          <div />
                        )}
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {formData.description.length}/200
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Size Configuration */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Tamaño de Etiqueta
                  </h3>
                  
                  {/* Size Presets */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {sizePresets.map((preset, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleSizePreset(preset)}
                        className={`p-3 text-sm border rounded-lg transition-colors ${
                          formData.width === preset.width && formData.height === preset.height
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                            : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                        }`}
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>

                  {/* Custom Size */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Ancho (mm) *
                      </label>
                      <input
                        type="number"
                        min="20"
                        max="100"
                        value={formData.width}
                        onChange={(e) => setFormData(prev => ({ ...prev, width: parseInt(e.target.value) || 50 }))}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                          errors.width ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                      {errors.width && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.width}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Alto (mm) *
                      </label>
                      <input
                        type="number"
                        min="15"
                        max="80"
                        value={formData.height}
                        onChange={(e) => setFormData(prev => ({ ...prev, height: parseInt(e.target.value) || 30 }))}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                          errors.height ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                      {errors.height && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.height}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Dynamic Fields */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Campos Dinámicos *
                  </h3>
                  
                  {/* Add Field */}
                  <div className="flex gap-2 mb-4">
                    <select
                      value={newField}
                      onChange={(e) => setNewField(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      <option value="">Seleccionar campo...</option>
                      {fieldOptions.filter(option => !formData.fields.includes(option.value)).map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => handleFieldAdd(newField)}
                      disabled={!newField}
                      className="px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
                    >
                      Agregar
                    </button>
                  </div>

                  {/* Selected Fields */}
                  <div className="space-y-2">
                    {formData.fields.map((field, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {fieldOptions.find(option => option.value === field)?.label || field}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleFieldRemove(field)}
                          className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {errors.fields && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.fields}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column - Preview */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Vista Previa
                  </h3>
                  
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
                    <div className="flex items-center justify-center">
                      <div 
                        className="bg-white dark:bg-gray-900 border-2 border-gray-800 dark:border-gray-200 rounded p-4 relative"
                        style={{
                          width: `${Math.max(formData.width * 2, 120)}px`,
                          height: `${Math.max(formData.height * 2, 80)}px`,
                          minWidth: '120px',
                          minHeight: '80px'
                        }}
                      >
                        {/* Mock content based on fields */}
                        <div className="h-full flex flex-col justify-between text-xs">
                          <div>
                            {formData.fields.includes('nombre') && (
                              <div className="font-bold text-gray-900 dark:text-white mb-1">
                                {formData.name || 'Nombre del Producto'}
                              </div>
                            )}
                            {formData.fields.includes('descripcion') && (
                              <div className="text-gray-700 dark:text-gray-300 text-xs">
                                Descripción del producto
                              </div>
                            )}
                          </div>
                          <div className="flex justify-between items-end">
                            {formData.fields.includes('precio') && (
                              <div className="font-bold text-primary-600 text-sm">
                                $0.00
                              </div>
                            )}
                            {formData.fields.includes('codigo') && (
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                #000000
                              </div>
                            )}
                          </div>
                          {formData.fields.includes('fecha') && (
                            <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                              {new Date().toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Tamaño: {formData.width}×{formData.height}mm
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {formData.fields.length} campo{formData.fields.length !== 1 ? 's' : ''} dinámico{formData.fields.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Template Info Summary */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    Resumen de la Plantilla
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-blue-700 dark:text-blue-300">Categoría:</span>
                      <span className="text-blue-900 dark:text-blue-100 capitalize">{formData.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700 dark:text-blue-300">Dimensiones:</span>
                      <span className="text-blue-900 dark:text-blue-100">{formData.width}×{formData.height}mm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700 dark:text-blue-300">Campos:</span>
                      <span className="text-blue-900 dark:text-blue-100">{formData.fields.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
              >
                <Eye className="h-4 w-4" />
                <span>Vista previa detallada</span>
              </button>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Guardando...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>{mode === 'create' ? 'Crear Plantilla' : 'Guardar Cambios'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default TemplateForm;