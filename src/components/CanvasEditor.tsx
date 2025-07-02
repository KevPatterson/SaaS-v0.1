import React, { useEffect, useRef, useState, useCallback } from 'react';
import { fabric } from 'fabric';
import { motion } from 'framer-motion';
import { 
  Type, 
  Image as ImageIcon, 
  QrCode, 
  Barcode as BarcodeIcon,
  Square,
  Circle,
  Triangle,
  Minus,
  MousePointer,
  RotateCw,
  Copy,
  Trash2,
  Layers,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Bold,
  Italic,
  Underline,
  Palette,
  Upload,
  Download,
  Save,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Grid3X3,
  Ruler,
  Move3D
} from 'lucide-react';
import { ChromePicker } from 'react-color';
import QRCode from 'qrcode';
import JsBarcode from 'jsbarcode';
import toast from 'react-hot-toast';

interface CanvasEditorProps {
  width: number;
  height: number;
  onSave?: (canvasData: any) => void;
  initialData?: any;
}

interface LayerItem {
  id: string;
  name: string;
  type: string;
  visible: boolean;
  locked: boolean;
  object: fabric.Object;
}

const CanvasEditor: React.FC<CanvasEditorProps> = ({ 
  width = 200, 
  height = 120, 
  onSave,
  initialData 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // State management
  const [activeTool, setActiveTool] = useState('select');
  const [selectedObject, setSelectedObject] = useState<fabric.Object | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [currentColor, setCurrentColor] = useState('#000000');
  const [fontSize, setFontSize] = useState(16);
  const [fontFamily, setFontFamily] = useState('Arial');
  const [zoom, setZoom] = useState(100);
  const [showGrid, setShowGrid] = useState(true);
  const [showRulers, setShowRulers] = useState(true);
  const [layers, setLayers] = useState<LayerItem[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [qrText, setQrText] = useState('');
  const [barcodeText, setBarcodeText] = useState('');
  const [barcodeFormat, setBarcodeFormat] = useState('CODE128');

  // Font options
  const fontOptions = [
    'Arial', 'Helvetica', 'Times New Roman', 'Courier New', 'Verdana',
    'Georgia', 'Palatino', 'Garamond', 'Bookman', 'Comic Sans MS',
    'Trebuchet MS', 'Arial Black', 'Impact'
  ];

  // Barcode formats
  const barcodeFormats = [
    { value: 'CODE128', label: 'Code 128' },
    { value: 'EAN13', label: 'EAN-13' },
    { value: 'UPC', label: 'UPC-A' },
    { value: 'CODE39', label: 'Code 39' },
    { value: 'ITF14', label: 'ITF-14' }
  ];

  // Initialize canvas
  useEffect(() => {
    if (canvasRef.current && !fabricCanvasRef.current) {
      const canvas = new fabric.Canvas(canvasRef.current, {
        width: width,
        height: height,
        backgroundColor: '#ffffff',
        selection: true,
        preserveObjectStacking: true,
      });

      // Add grid
      if (showGrid) {
        addGrid(canvas);
      }

      // Event listeners
      canvas.on('selection:created', handleSelection);
      canvas.on('selection:updated', handleSelection);
      canvas.on('selection:cleared', () => setSelectedObject(null));
      canvas.on('object:modified', saveState);
      canvas.on('object:added', updateLayers);
      canvas.on('object:removed', updateLayers);

      fabricCanvasRef.current = canvas;
      saveState();
    }

    return () => {
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
        fabricCanvasRef.current = null;
      }
    };
  }, [width, height]);

  // Handle object selection
  const handleSelection = useCallback((e: fabric.IEvent) => {
    const activeObject = e.selected?.[0] || e.target;
    setSelectedObject(activeObject || null);
    
    if (activeObject) {
      if (activeObject.type === 'i-text' || activeObject.type === 'text') {
        const textObj = activeObject as fabric.IText;
        setFontSize(textObj.fontSize || 16);
        setFontFamily(textObj.fontFamily || 'Arial');
        setCurrentColor(textObj.fill as string || '#000000');
      }
    }
  }, []);

  // Save canvas state for undo/redo
  const saveState = useCallback(() => {
    if (!fabricCanvasRef.current) return;
    
    const state = JSON.stringify(fabricCanvasRef.current.toJSON());
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(state);
    
    if (newHistory.length > 50) {
      newHistory.shift();
    }
    
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  // Undo function
  const undo = useCallback(() => {
    if (historyIndex > 0 && fabricCanvasRef.current) {
      const prevState = history[historyIndex - 1];
      fabricCanvasRef.current.loadFromJSON(prevState, () => {
        fabricCanvasRef.current?.renderAll();
        setHistoryIndex(historyIndex - 1);
      });
    }
  }, [history, historyIndex]);

  // Redo function
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1 && fabricCanvasRef.current) {
      const nextState = history[historyIndex + 1];
      fabricCanvasRef.current.loadFromJSON(nextState, () => {
        fabricCanvasRef.current?.renderAll();
        setHistoryIndex(historyIndex + 1);
      });
    }
  }, [history, historyIndex]);

  // Add grid to canvas
  const addGrid = (canvas: fabric.Canvas) => {
    const gridSize = 10;
    const canvasWidth = canvas.getWidth();
    const canvasHeight = canvas.getHeight();

    // Vertical lines
    for (let i = 0; i <= canvasWidth; i += gridSize) {
      const line = new fabric.Line([i, 0, i, canvasHeight], {
        stroke: '#e5e5e5',
        strokeWidth: 0.5,
        selectable: false,
        evented: false,
        excludeFromExport: true
      });
      canvas.add(line);
      canvas.sendToBack(line);
    }

    // Horizontal lines
    for (let i = 0; i <= canvasHeight; i += gridSize) {
      const line = new fabric.Line([0, i, canvasWidth, i], {
        stroke: '#e5e5e5',
        strokeWidth: 0.5,
        selectable: false,
        evented: false,
        excludeFromExport: true
      });
      canvas.add(line);
      canvas.sendToBack(line);
    }
  };

  // Update layers list
  const updateLayers = useCallback(() => {
    if (!fabricCanvasRef.current) return;
    
    const objects = fabricCanvasRef.current.getObjects().filter(obj => !obj.excludeFromExport);
    const newLayers: LayerItem[] = objects.map((obj, index) => ({
      id: obj.id || `layer-${index}`,
      name: obj.name || `${obj.type} ${index + 1}`,
      type: obj.type || 'object',
      visible: obj.visible !== false,
      locked: obj.selectable === false,
      object: obj
    }));
    
    setLayers(newLayers);
  }, []);

  // Tool functions
  const addText = () => {
    if (!fabricCanvasRef.current) return;
    
    const text = new fabric.IText('Texto de ejemplo', {
      left: 50,
      top: 50,
      fontSize: fontSize,
      fontFamily: fontFamily,
      fill: currentColor,
      editable: true,
      name: 'Texto'
    });
    
    fabricCanvasRef.current.add(text);
    fabricCanvasRef.current.setActiveObject(text);
    saveState();
  };

  const addRectangle = () => {
    if (!fabricCanvasRef.current) return;
    
    const rect = new fabric.Rect({
      left: 50,
      top: 50,
      width: 80,
      height: 60,
      fill: currentColor,
      stroke: '#000000',
      strokeWidth: 1,
      name: 'Rectángulo'
    });
    
    fabricCanvasRef.current.add(rect);
    fabricCanvasRef.current.setActiveObject(rect);
    saveState();
  };

  const addCircle = () => {
    if (!fabricCanvasRef.current) return;
    
    const circle = new fabric.Circle({
      left: 50,
      top: 50,
      radius: 30,
      fill: currentColor,
      stroke: '#000000',
      strokeWidth: 1,
      name: 'Círculo'
    });
    
    fabricCanvasRef.current.add(circle);
    fabricCanvasRef.current.setActiveObject(circle);
    saveState();
  };

  const addLine = () => {
    if (!fabricCanvasRef.current) return;
    
    const line = new fabric.Line([50, 50, 150, 50], {
      stroke: currentColor,
      strokeWidth: 2,
      name: 'Línea'
    });
    
    fabricCanvasRef.current.add(line);
    fabricCanvasRef.current.setActiveObject(line);
    saveState();
  };

  const addQRCode = async () => {
    if (!fabricCanvasRef.current || !qrText.trim()) {
      toast.error('Ingresa el texto para el código QR');
      return;
    }
    
    try {
      const qrDataURL = await QRCode.toDataURL(qrText, {
        width: 100,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      
      fabric.Image.fromURL(qrDataURL, (img) => {
        if (!fabricCanvasRef.current) return;
        
        img.set({
          left: 50,
          top: 50,
          scaleX: 0.8,
          scaleY: 0.8,
          name: 'Código QR'
        });
        
        fabricCanvasRef.current.add(img);
        fabricCanvasRef.current.setActiveObject(img);
        saveState();
      });
      
      setQrText('');
      toast.success('Código QR agregado');
    } catch (error) {
      toast.error('Error al generar código QR');
    }
  };

  const addBarcode = () => {
    if (!fabricCanvasRef.current || !barcodeText.trim()) {
      toast.error('Ingresa el texto para el código de barras');
      return;
    }
    
    try {
      const canvas = document.createElement('canvas');
      JsBarcode(canvas, barcodeText, {
        format: barcodeFormat,
        width: 2,
        height: 50,
        displayValue: true,
        fontSize: 12,
        textMargin: 5
      });
      
      const barcodeDataURL = canvas.toDataURL();
      
      fabric.Image.fromURL(barcodeDataURL, (img) => {
        if (!fabricCanvasRef.current) return;
        
        img.set({
          left: 50,
          top: 50,
          scaleX: 0.8,
          scaleY: 0.8,
          name: 'Código de Barras'
        });
        
        fabricCanvasRef.current.add(img);
        fabricCanvasRef.current.setActiveObject(img);
        saveState();
      });
      
      setBarcodeText('');
      toast.success('Código de barras agregado');
    } catch (error) {
      toast.error('Error al generar código de barras');
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !fabricCanvasRef.current) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataURL = e.target?.result as string;
      
      fabric.Image.fromURL(dataURL, (img) => {
        if (!fabricCanvasRef.current) return;
        
        // Scale image to fit canvas
        const maxWidth = fabricCanvasRef.current.getWidth() * 0.5;
        const maxHeight = fabricCanvasRef.current.getHeight() * 0.5;
        
        const scale = Math.min(maxWidth / img.width!, maxHeight / img.height!);
        
        img.set({
          left: 50,
          top: 50,
          scaleX: scale,
          scaleY: scale,
          name: 'Imagen'
        });
        
        fabricCanvasRef.current.add(img);
        fabricCanvasRef.current.setActiveObject(img);
        saveState();
      });
    };
    
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  // Object manipulation functions
  const deleteSelected = () => {
    if (!fabricCanvasRef.current || !selectedObject) return;
    
    fabricCanvasRef.current.remove(selectedObject);
    setSelectedObject(null);
    saveState();
  };

  const duplicateSelected = () => {
    if (!fabricCanvasRef.current || !selectedObject) return;
    
    selectedObject.clone((cloned: fabric.Object) => {
      cloned.set({
        left: (selectedObject.left || 0) + 10,
        top: (selectedObject.top || 0) + 10,
      });
      
      fabricCanvasRef.current?.add(cloned);
      fabricCanvasRef.current?.setActiveObject(cloned);
      saveState();
    });
  };

  const bringToFront = () => {
    if (!fabricCanvasRef.current || !selectedObject) return;
    
    fabricCanvasRef.current.bringToFront(selectedObject);
    saveState();
  };

  const sendToBack = () => {
    if (!fabricCanvasRef.current || !selectedObject) return;
    
    fabricCanvasRef.current.sendToBack(selectedObject);
    saveState();
  };

  // Text formatting functions
  const updateTextProperty = (property: string, value: any) => {
    if (!selectedObject || (selectedObject.type !== 'i-text' && selectedObject.type !== 'text')) return;
    
    const textObj = selectedObject as fabric.IText;
    textObj.set(property, value);
    fabricCanvasRef.current?.renderAll();
    saveState();
  };

  const toggleBold = () => {
    if (!selectedObject) return;
    const textObj = selectedObject as fabric.IText;
    const currentWeight = textObj.fontWeight;
    updateTextProperty('fontWeight', currentWeight === 'bold' ? 'normal' : 'bold');
  };

  const toggleItalic = () => {
    if (!selectedObject) return;
    const textObj = selectedObject as fabric.IText;
    const currentStyle = textObj.fontStyle;
    updateTextProperty('fontStyle', currentStyle === 'italic' ? 'normal' : 'italic');
  };

  const toggleUnderline = () => {
    if (!selectedObject) return;
    const textObj = selectedObject as fabric.IText;
    const currentUnderline = textObj.underline;
    updateTextProperty('underline', !currentUnderline);
  };

  const setTextAlign = (align: string) => {
    updateTextProperty('textAlign', align);
  };

  // Canvas controls
  const zoomIn = () => {
    if (!fabricCanvasRef.current) return;
    const newZoom = Math.min(zoom + 25, 400);
    setZoom(newZoom);
    fabricCanvasRef.current.setZoom(newZoom / 100);
    fabricCanvasRef.current.renderAll();
  };

  const zoomOut = () => {
    if (!fabricCanvasRef.current) return;
    const newZoom = Math.max(zoom - 25, 25);
    setZoom(newZoom);
    fabricCanvasRef.current.setZoom(newZoom / 100);
    fabricCanvasRef.current.renderAll();
  };

  const resetZoom = () => {
    if (!fabricCanvasRef.current) return;
    setZoom(100);
    fabricCanvasRef.current.setZoom(1);
    fabricCanvasRef.current.renderAll();
  };

  // Export functions
  const exportAsImage = () => {
    if (!fabricCanvasRef.current) return;
    
    const dataURL = fabricCanvasRef.current.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2
    });
    
    const link = document.createElement('a');
    link.download = 'etiqueta.png';
    link.href = dataURL;
    link.click();
  };

  const saveCanvas = () => {
    if (!fabricCanvasRef.current) return;
    
    const canvasData = fabricCanvasRef.current.toJSON();
    onSave?.(canvasData);
    toast.success('Canvas guardado');
  };

  // Tools array
  const tools = [
    { id: 'select', name: 'Seleccionar', icon: <MousePointer className="h-4 w-4" />, action: () => setActiveTool('select') },
    { id: 'text', name: 'Texto', icon: <Type className="h-4 w-4" />, action: addText },
    { id: 'image', name: 'Imagen', icon: <ImageIcon className="h-4 w-4" />, action: () => fileInputRef.current?.click() },
    { id: 'rectangle', name: 'Rectángulo', icon: <Square className="h-4 w-4" />, action: addRectangle },
    { id: 'circle', name: 'Círculo', icon: <Circle className="h-4 w-4" />, action: addCircle },
    { id: 'line', name: 'Línea', icon: <Minus className="h-4 w-4" />, action: addLine },
  ];

  return (
    <div className="flex h-full bg-gray-100 dark:bg-gray-900">
      {/* Left Toolbar */}
      <div className="w-16 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col items-center py-4 space-y-2">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={tool.action}
            className={`p-3 rounded-lg transition-colors ${
              activeTool === tool.id 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            title={tool.name}
          >
            {tool.icon}
          </button>
        ))}
      </div>

      {/* Properties Panel */}
      <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 overflow-y-auto">
        <div className="space-y-6">
          {/* Canvas Controls */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Canvas</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Zoom: {zoom}%</span>
                <div className="flex space-x-1">
                  <button onClick={zoomOut} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <button onClick={resetZoom} className="px-2 py-1 text-xs hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                    {zoom}%
                  </button>
                  <button onClick={zoomIn} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                    <ZoomIn className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowGrid(!showGrid)}
                  className={`flex-1 p-2 rounded text-sm ${showGrid ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-gray-100 dark:bg-gray-700'}`}
                >
                  <Grid3X3 className="h-4 w-4 mx-auto" />
                </button>
                <button
                  onClick={() => setShowRulers(!showRulers)}
                  className={`flex-1 p-2 rounded text-sm ${showRulers ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-gray-100 dark:bg-gray-700'}`}
                >
                  <Ruler className="h-4 w-4 mx-auto" />
                </button>
              </div>
            </div>
          </div>

          {/* QR Code Generator */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Código QR</h3>
            <div className="space-y-2">
              <input
                type="text"
                value={qrText}
                onChange={(e) => setQrText(e.target.value)}
                placeholder="Texto o URL para QR"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <button
                onClick={addQRCode}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 px-3 rounded-lg text-sm flex items-center justify-center"
              >
                <QrCode className="h-4 w-4 mr-2" />
                Agregar QR
              </button>
            </div>
          </div>

          {/* Barcode Generator */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Código de Barras</h3>
            <div className="space-y-2">
              <select
                value={barcodeFormat}
                onChange={(e) => setBarcodeFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {barcodeFormats.map(format => (
                  <option key={format.value} value={format.value}>{format.label}</option>
                ))}
              </select>
              <input
                type="text"
                value={barcodeText}
                onChange={(e) => setBarcodeText(e.target.value)}
                placeholder="Texto para código de barras"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <button
                onClick={addBarcode}
                className="w-full bg-secondary-600 hover:bg-secondary-700 text-white py-2 px-3 rounded-lg text-sm flex items-center justify-center"
              >
                <BarcodeIcon className="h-4 w-4 mr-2" />
                Agregar Código
              </button>
            </div>
          </div>

          {/* Text Properties */}
          {selectedObject && (selectedObject.type === 'i-text' || selectedObject.type === 'text') && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Propiedades de Texto</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Fuente</label>
                  <select
                    value={fontFamily}
                    onChange={(e) => {
                      setFontFamily(e.target.value);
                      updateTextProperty('fontFamily', e.target.value);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    {fontOptions.map(font => (
                      <option key={font} value={font}>{font}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Tamaño</label>
                  <input
                    type="number"
                    min="8"
                    max="72"
                    value={fontSize}
                    onChange={(e) => {
                      const size = parseInt(e.target.value);
                      setFontSize(size);
                      updateTextProperty('fontSize', size);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 mb-2">Formato</label>
                  <div className="flex space-x-1">
                    <button
                      onClick={toggleBold}
                      className="p-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Bold className="h-4 w-4" />
                    </button>
                    <button
                      onClick={toggleItalic}
                      className="p-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Italic className="h-4 w-4" />
                    </button>
                    <button
                      onClick={toggleUnderline}
                      className="p-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Underline className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 mb-2">Alineación</label>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => setTextAlign('left')}
                      className="p-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <AlignLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setTextAlign('center')}
                      className="p-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <AlignCenter className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setTextAlign('right')}
                      className="p-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <AlignRight className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setTextAlign('justify')}
                      className="p-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <AlignJustify className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Color Picker */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Color</h3>
            <div className="space-y-2">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center px-3"
                style={{ backgroundColor: currentColor }}
              >
                <Palette className="h-4 w-4 mr-2 text-white" />
                <span className="text-white text-sm">{currentColor}</span>
              </button>
              
              {showColorPicker && (
                <div className="absolute z-10">
                  <ChromePicker
                    color={currentColor}
                    onChange={(color) => {
                      setCurrentColor(color.hex);
                      if (selectedObject) {
                        if (selectedObject.type === 'i-text' || selectedObject.type === 'text') {
                          updateTextProperty('fill', color.hex);
                        } else {
                          selectedObject.set('fill', color.hex);
                          fabricCanvasRef.current?.renderAll();
                        }
                      }
                    }}
                  />
                  <button
                    onClick={() => setShowColorPicker(false)}
                    className="mt-2 w-full bg-gray-600 text-white py-1 px-3 rounded text-sm"
                  >
                    Cerrar
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Object Actions */}
          {selectedObject && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Acciones</h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={duplicateSelected}
                  className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-sm flex items-center justify-center"
                >
                  <Copy className="h-4 w-4 mr-1" />
                  Duplicar
                </button>
                <button
                  onClick={deleteSelected}
                  className="p-2 bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 rounded text-sm flex items-center justify-center"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Eliminar
                </button>
                <button
                  onClick={bringToFront}
                  className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-sm flex items-center justify-center"
                >
                  <Move3D className="h-4 w-4 mr-1" />
                  Al frente
                </button>
                <button
                  onClick={sendToBack}
                  className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-sm flex items-center justify-center"
                >
                  <Move3D className="h-4 w-4 mr-1" />
                  Atrás
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <div className="h-14 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={undo}
              disabled={historyIndex <= 0}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors disabled:opacity-50"
            >
              <Undo className="h-4 w-4" />
            </button>
            <button
              onClick={redo}
              disabled={historyIndex >= history.length - 1}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors disabled:opacity-50"
            >
              <Redo className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={saveCanvas}
              className="px-4 py-2 bg-secondary-600 hover:bg-secondary-700 text-white rounded-lg font-medium transition-colors flex items-center"
            >
              <Save className="h-4 w-4 mr-2" />
              Guardar
            </button>
            <button
              onClick={exportAsImage}
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors flex items-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </button>
          </div>
        </div>

        {/* Canvas Container */}
        <div className="flex-1 p-8 overflow-auto bg-gray-50 dark:bg-gray-900">
          <div className="flex items-center justify-center min-h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg shadow-lg p-4"
            >
              <canvas
                ref={canvasRef}
                className="border border-gray-300 dark:border-gray-600"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Right Panel - Layers */}
      <div className="w-64 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 p-4 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Capas</h3>
            <div className="space-y-2">
              {layers.map((layer, index) => (
                <div
                  key={layer.id}
                  className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        layer.object.set('visible', !layer.visible);
                        fabricCanvasRef.current?.renderAll();
                        updateLayers();
                      }}
                      className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                    >
                      {layer.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                    <span className="text-sm text-gray-900 dark:text-white truncate">
                      {layer.name}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      layer.object.set('selectable', layer.locked);
                      updateLayers();
                    }}
                    className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                  >
                    {layer.locked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
    </div>
  );
};

export default CanvasEditor;