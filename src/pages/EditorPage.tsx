import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, Download, Printer as Print, Type, Image, QrCode, Barcode as Barcode3, Square, Circle, Undo, Redo, ZoomIn, ZoomOut, Grid3X3, Settings, Palette, AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline } from 'lucide-react';
import { useEditorStore } from '../store/editorStore';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const EditorPage: React.FC = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeTool, setActiveTool] = useState('select');
  const [showGrid, setShowGrid] = useState(true);
  const [zoom, setZoom] = useState(100);
  const [selectedElement, setSelectedElement] = useState<any>(null);
  
  const { currentTemplate, canvas, setCanvas, loadTemplate } = useEditorStore();

  useEffect(() => {
    if (templateId) {
      loadTemplate(templateId);
    }
  }, [templateId, loadTemplate]);

  useEffect(() => {
    if (canvasRef.current && !canvas) {
      // Initialize Fabric.js canvas would go here
      // For demo purposes, we'll simulate the canvas
      console.log('Canvas initialized');
    }
  }, [canvas]);

  const tools = [
    { id: 'select', name: 'Seleccionar', icon: <Square className="h-4 w-4" /> },
    { id: 'text', name: 'Texto', icon: <Type className="h-4 w-4" /> },
    { id: 'image', name: 'Imagen', icon: <Image className="h-4 w-4" /> },
    { id: 'qr', name: 'Código QR', icon: <QrCode className="h-4 w-4" /> },
    { id: 'barcode', name: 'Código de Barras', icon: <Barcode3 className="h-4 w-4" /> },
    { id: 'rectangle', name: 'Rectángulo', icon: <Square className="h-4 w-4" /> },
    { id: 'circle', name: 'Círculo', icon: <Circle className="h-4 w-4" /> },
  ];

  const handleSave = async () => {
    toast.success('Plantilla guardada exitosamente');
  };

  const handleExport = () => {
    toast.success('Exportando como PDF...');
  };

  const handlePrint = () => {
    toast.success('Enviando a imprimir...');
  };

  const addTextField = () => {
    setActiveTool('text');
    // Add text field logic would go here
    toast.success('Campo de texto agregado');
  };

  const addDynamicField = (fieldType: string) => {
    // Add dynamic field logic would go here
    toast.success(`Campo ${fieldType} agregado`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      
      <div className="flex h-screen">
        {/* Left Toolbar */}
        <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-2">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`p-3 rounded-lg transition-colors ${
                activeTool === tool.id 
                  ? 'bg-primary-100 text-primary-600' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              title={tool.name}
            >
              {tool.icon}
            </button>
          ))}
        </div>

        {/* Properties Panel */}
        <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
          <div className="space-y-6">
            {/* Template Info */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Información</h3>
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Nombre de la plantilla"
                  defaultValue={currentTemplate?.name || 'Nueva Plantilla'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                />
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                  <option value="food">Alimentación</option>
                  <option value="retail">Retail</option>
                  <option value="pharmacy">Farmacia</option>
                  <option value="general">General</option>
                </select>
              </div>
            </div>

            {/* Canvas Size */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Tamaño de Etiqueta</h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Ancho (mm)</label>
                  <input
                    type="number"
                    defaultValue={50}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Alto (mm)</label>
                  <input
                    type="number"
                    defaultValue={30}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
              </div>
              <div className="mt-2">
                <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm">
                  <option>50×30mm (Estándar)</option>
                  <option>40×25mm (Pequeña)</option>
                  <option>60×35mm (Grande)</option>
                  <option>Personalizado</option>
                </select>
              </div>
            </div>

            {/* Quick Add */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Elementos Rápidos</h3>
              <div className="space-y-2">
                <button
                  onClick={addTextField}
                  className="w-full px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm transition-colors flex items-center"
                >
                  <Type className="h-4 w-4 mr-2" />
                  Agregar Texto
                </button>
                <button
                  onClick={() => addDynamicField('precio')}
                  className="w-full px-3 py-2 bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-lg text-sm transition-colors flex items-center"
                >
                  <span className="text-primary-600 mr-2">{'${}'}</span>
                  Campo Precio
                </button>
                <button
                  onClick={() => addDynamicField('nombre')}
                  className="w-full px-3 py-2 bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-lg text-sm transition-colors flex items-center"
                >
                  <span className="text-primary-600 mr-2">{'${}'}</span>
                  Campo Nombre
                </button>
                <button
                  onClick={() => addDynamicField('fecha')}
                  className="w-full px-3 py-2 bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-lg text-sm transition-colors flex items-center"
                >
                  <span className="text-primary-600 mr-2">{'${}'}</span>
                  Campo Fecha
                </button>
              </div>
            </div>

            {/* Element Properties */}
            {selectedElement && (
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Propiedades</h3>
                <div className="space-y-3">
                  {/* Font Controls */}
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Fuente</label>
                    <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm">
                      <option>Arial</option>
                      <option>Helvetica</option>
                      <option>Times</option>
                      <option>Courier</option>
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Tamaño</label>
                      <input
                        type="number"
                        defaultValue={12}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Color</label>
                      <input
                        type="color"
                        defaultValue="#000000"
                        className="w-full h-8 border border-gray-300 rounded"
                      />
                    </div>
                  </div>

                  {/* Text Formatting */}
                  <div>
                    <label className="block text-xs text-gray-600 mb-2">Formato</label>
                    <div className="flex space-x-1">
                      <button className="p-1 border border-gray-300 rounded hover:bg-gray-50">
                        <Bold className="h-3 w-3" />
                      </button>
                      <button className="p-1 border border-gray-300 rounded hover:bg-gray-50">
                        <Italic className="h-3 w-3" />
                      </button>
                      <button className="p-1 border border-gray-300 rounded hover:bg-gray-50">
                        <Underline className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Alignment */}
                  <div>
                    <label className="block text-xs text-gray-600 mb-2">Alineación</label>
                    <div className="flex space-x-1">
                      <button className="p-1 border border-gray-300 rounded hover:bg-gray-50">
                        <AlignLeft className="h-3 w-3" />
                      </button>
                      <button className="p-1 border border-gray-300 rounded hover:bg-gray-50">
                        <AlignCenter className="h-3 w-3" />
                      </button>
                      <button className="p-1 border border-gray-300 rounded hover:bg-gray-50">
                        <AlignRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col">
          {/* Top Toolbar */}
          <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
                <Undo className="h-4 w-4" />
              </button>
              <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
                <Redo className="h-4 w-4" />
              </button>
              <div className="w-px h-6 bg-gray-300"></div>
              <button
                onClick={() => setShowGrid(!showGrid)}
                className={`p-2 transition-colors ${
                  showGrid ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
                }`}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setZoom(Math.max(25, zoom - 25))}
                  className="p-1 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="text-sm text-gray-600 min-w-12 text-center">{zoom}%</span>
                <button
                  onClick={() => setZoom(Math.min(200, zoom + 25))}
                  className="p-1 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-secondary-600 hover:bg-secondary-700 text-white rounded-lg font-medium transition-colors flex items-center"
              >
                <Save className="h-4 w-4 mr-2" />
                Guardar
              </button>
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors flex items-center"
              >
                <Print className="h-4 w-4 mr-2" />
                Imprimir
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 p-8 overflow-auto">
            <div className="flex items-center justify-center min-h-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg shadow-lg p-8"
                style={{
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'center',
                }}
              >
                <div className="relative">
                  {/* Label Preview */}
                  <div 
                    className="border-2 border-gray-800 bg-white relative"
                    style={{
                      width: '200px', // 50mm at 4px/mm
                      height: '120px', // 30mm at 4px/mm
                    }}
                  >
                    {showGrid && (
                      <div className="absolute inset-0 opacity-20">
                        <svg width="100%" height="100%">
                          <defs>
                            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#gray" strokeWidth="0.5"/>
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#grid)" />
                        </svg>
                      </div>
                    )}

                    {/* Demo Content */}
                    <div className="p-4 h-full flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-bold mb-1">PANADERÍA ARTESANAL</div>
                        <div className="text-sm font-semibold">Croissant de Mantequilla</div>
                      </div>
                      <div className="flex justify-between items-end">
                        <div className="text-lg font-bold text-primary-600">$2.50</div>
                        <div className="text-xs">
                          <QrCode className="h-6 w-6" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                    style={{ pointerEvents: 'all' }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Panel - Dynamic Fields */}
        <div className="w-64 bg-white border-l border-gray-200 p-4 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Vista Previa de Impresión</h3>
              <p className="text-xs text-gray-600 mb-3">
                Completa los campos para ver cómo se verá tu etiqueta
              </p>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Nombre del Producto</label>
                  <input
                    type="text"
                    placeholder="Ej: Croissant de Mantequilla"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Precio</label>
                  <input
                    type="text"
                    placeholder="Ej: $2.50"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Fecha</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Código QR (URL)</label>
                  <input
                    type="url"
                    placeholder="https://mi-menu.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Configuración de Impresión</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Impresora</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>Zebra GX430t</option>
                    <option>Brother QL-800</option>
                    <option>Rollo X1040</option>
                    <option>Exportar como PDF</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Cantidad</label>
                  <input
                    type="number"
                    defaultValue={1}
                    min={1}
                    max={100}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Densidad</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>203 DPI (Estándar)</option>
                    <option>300 DPI (Alta calidad)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <button className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors">
                Imprimir Etiquetas
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;