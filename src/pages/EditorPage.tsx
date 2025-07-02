import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Settings, Share2, Printer as PrintIcon } from 'lucide-react';
import { useEditorStore } from '../store/editorStore';
import { useAuthStore } from '../store/authStore';
import Navbar from '../components/Navbar';
import CanvasEditor from '../components/CanvasEditor';
import toast from 'react-hot-toast';

const EditorPage: React.FC = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const { currentTemplate, loadTemplate, saveTemplate } = useEditorStore();
  const { addActivity, incrementStat, addTemplate, updateTemplate } = useAuthStore();
  
  const [templateName, setTemplateName] = useState('');
  const [templateCategory, setTemplateCategory] = useState<'food' | 'retail' | 'pharmacy' | 'general'>('food');
  const [canvasWidth, setCanvasWidth] = useState(200); // 50mm * 4px/mm
  const [canvasHeight, setCanvasHeight] = useState(120); // 30mm * 4px/mm
  const [showSettings, setShowSettings] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (templateId && templateId !== 'new') {
      loadTemplate(templateId).then((template) => {
        if (template) {
          setTemplateName(template.name);
          setTemplateCategory(template.category);
          setCanvasWidth(template.width * 4); // Convert mm to pixels
          setCanvasHeight(template.height * 4);
        }
      });
    } else {
      // New template
      setTemplateName('Nueva Plantilla');
      setTemplateCategory('food');
    }
  }, [templateId, loadTemplate]);

  const handleSave = async (canvasData: any) => {
    // Validaciones
    if (!templateName.trim()) {
      toast.error('El nombre de la plantilla es obligatorio');
      return;
    }

    if (templateName.length < 3) {
      toast.error('El nombre debe tener al menos 3 caracteres');
      return;
    }

    if (!canvasData || !canvasData.objects || canvasData.objects.length === 0) {
      toast.error('La plantilla debe tener al menos un elemento');
      return;
    }

    setIsSaving(true);

    try {
      // Simular guardado en base de datos
      await new Promise(resolve => setTimeout(resolve, 1500));

      const template = {
        id: templateId === 'new' ? Math.random().toString(36).substr(2, 9) : templateId!,
        name: templateName.trim(),
        category: templateCategory,
        description: `Plantilla de ${templateCategory} creada con el editor visual`,
        width: canvasWidth / 4, // Convert pixels to mm
        height: canvasHeight / 4,
        elements: canvasData.objects || [],
        fields: extractDynamicFields(canvasData.objects), // Extract dynamic fields from canvas
        preview: generatePreviewURL(),
        lastUsed: new Date().toISOString().split('T')[0],
        uses: currentTemplate?.uses || 0,
        createdAt: currentTemplate?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Guardar en el store
      if (templateId === 'new') {
        addTemplate(template);
        incrementStat('totalLabelsCreated');
        addActivity({
          action: 'Creaste',
          item: `la plantilla "${templateName}"`,
          type: 'create'
        });
      } else {
        updateTemplate(template);
        addActivity({
          action: 'Editaste',
          item: `la plantilla "${templateName}"`,
          type: 'edit'
        });
      }

      // Guardar en el editor store
      await saveTemplate(template);

      // Mostrar mensaje de éxito
      toast.success(
        templateId === 'new' 
          ? '¡Plantilla creada exitosamente!' 
          : '¡Plantilla actualizada exitosamente!'
      );

      // Redireccionar al dashboard después de un breve delay
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);

    } catch (error) {
      console.error('Error al guardar:', error);
      toast.error('Error al guardar la plantilla. Inténtalo de nuevo.');
    } finally {
      setIsSaving(false);
    }
  };

  // Función para extraer campos dinámicos del canvas
  const extractDynamicFields = (objects: any[]): string[] => {
    const fields: string[] = [];
    
    objects.forEach(obj => {
      if (obj.type === 'i-text' || obj.type === 'text') {
        const text = obj.text || '';
        const matches = text.match(/\{([^}]+)\}/g);
        if (matches) {
          matches.forEach((match: string) => {
            const field = match.replace(/[{}]/g, '');
            if (!fields.includes(field)) {
              fields.push(field);
            }
          });
        }
      }
    });
    
    return fields;
  };

  // Función para generar URL de preview
  const generatePreviewURL = (): string => {
    const previewImages = [
      'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      'https://images.pexels.com/photos/4113086/pexels-photo-4113086.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      'https://images.pexels.com/photos/6191416/pexels-photo-6191416.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      'https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1'
    ];
    
    return previewImages[Math.floor(Math.random() * previewImages.length)];
  };

  const handlePrint = () => {
    incrementStat('totalPrints', 5);
    incrementStat('timesSaved', 1);
    addActivity({
      action: 'Imprimiste',
      item: `5 etiquetas de "${templateName}"`,
      type: 'print'
    });
    toast.success('Enviando a imprimir...');
  };

  const handleShare = () => {
    incrementStat('sharedTemplates');
    addActivity({
      action: 'Compartiste',
      item: `la plantilla "${templateName}"`,
      type: 'share'
    });
    
    // Simular copia al portapapeles
    const shareUrl = `${window.location.origin}/template/${templateId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      toast.success('Enlace de plantilla copiado al portapapeles');
    }).catch(() => {
      toast.success('Plantilla compartida exitosamente');
    });
  };

  // Size presets in mm
  const sizePresets = [
    { name: 'Pequeña', width: 40, height: 25 },
    { name: 'Estándar', width: 50, height: 30 },
    { name: 'Grande', width: 60, height: 35 },
    { name: 'Extra Grande', width: 80, height: 50 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Navbar />
      
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              disabled={isSaving}
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                className="text-xl font-bold bg-transparent border-none outline-none text-gray-900 dark:text-white focus:bg-gray-50 dark:focus:bg-gray-700 px-2 py-1 rounded"
                placeholder="Nombre de la plantilla"
                disabled={isSaving}
                maxLength={50}
              />
              
              <select
                value={templateCategory}
                onChange={(e) => setTemplateCategory(e.target.value as any)}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                disabled={isSaving}
              >
                <option value="food">Alimentación</option>
                <option value="retail">Retail</option>
                <option value="pharmacy">Farmacia</option>
                <option value="general">General</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              disabled={isSaving}
            >
              <Settings className="h-5 w-5" />
            </button>
            
            <button
              onClick={handleShare}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              disabled={isSaving}
            >
              <Share2 className="h-4 w-4" />
              <span>Compartir</span>
            </button>
            
            <button
              onClick={handlePrint}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white rounded-lg font-medium transition-colors"
              disabled={isSaving}
            >
              <PrintIcon className="h-4 w-4" />
              <span>Imprimir</span>
            </button>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Canvas Size */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                  Tamaño del Canvas
                </h4>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Ancho (mm)
                      </label>
                      <input
                        type="number"
                        min="20"
                        max="100"
                        value={canvasWidth / 4}
                        onChange={(e) => setCanvasWidth(parseInt(e.target.value) * 4 || 200)}
                        className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        disabled={isSaving}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Alto (mm)
                      </label>
                      <input
                        type="number"
                        min="15"
                        max="80"
                        value={canvasHeight / 4}
                        onChange={(e) => setCanvasHeight(parseInt(e.target.value) * 4 || 120)}
                        className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        disabled={isSaving}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-2">
                      Presets de Tamaño
                    </label>
                    <div className="grid grid-cols-2 gap-1">
                      {sizePresets.map((preset, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setCanvasWidth(preset.width * 4);
                            setCanvasHeight(preset.height * 4);
                          }}
                          className="p-2 text-xs border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                          disabled={isSaving}
                        >
                          {preset.name}
                          <br />
                          <span className="text-gray-500 dark:text-gray-400">
                            {preset.width}×{preset.height}mm
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Export Settings */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                  Configuración de Exportación
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Resolución (DPI)
                    </label>
                    <select className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                      <option value="203">203 DPI (Estándar)</option>
                      <option value="300">300 DPI (Alta calidad)</option>
                      <option value="600">600 DPI (Máxima calidad)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Formato de Exportación
                    </label>
                    <select className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                      <option value="png">PNG (Recomendado)</option>
                      <option value="jpg">JPG</option>
                      <option value="pdf">PDF</option>
                      <option value="svg">SVG (Vectorial)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Print Settings */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                  Configuración de Impresión
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Impresora
                    </label>
                    <select className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                      <option value="zebra">Zebra GX430t</option>
                      <option value="brother">Brother QL-800</option>
                      <option value="rollo">Rollo X1040</option>
                      <option value="pdf">Exportar como PDF</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Cantidad de Copias
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      defaultValue="1"
                      className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Loading Indicator */}
        {isSaving && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 p-3 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-primary-700 dark:text-primary-300 font-medium">
                Guardando plantilla...
              </span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Canvas Editor */}
      <div className="h-[calc(100vh-140px)]">
        <CanvasEditor
          width={canvasWidth}
          height={canvasHeight}
          onSave={handleSave}
          initialData={currentTemplate?.elements}
          disabled={isSaving}
        />
      </div>
    </div>
  );
};

export default EditorPage;