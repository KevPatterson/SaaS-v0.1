import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Copy, 
  Trash2, 
  Download,
  Eye,
  Calendar,
  TrendingUp,
  Users,
  Printer,
  BarChart3,
  FileText,
  Clock,
  SortAsc,
  SortDesc
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import Navbar from '../components/Navbar';
import TemplateForm from '../components/TemplateForm';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import TemplateViewer from '../components/TemplateViewer';
import toast from 'react-hot-toast';

const DashboardPage: React.FC = () => {
  const { 
    user, 
    userTemplates, 
    recentActivity, 
    addTemplate, 
    removeTemplate, 
    duplicateTemplate,
    addActivity, 
    incrementStat 
  } = useAuthStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'uses'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  // Modal states
  const [showTemplateForm, setShowTemplateForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showTemplateViewer, setShowTemplateViewer] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [isDeleting, setIsDeleting] = useState(false);

  // Calcular estadísticas dinámicas basadas en datos reales del usuario
  const stats = [
    { 
      name: 'Etiquetas Creadas', 
      value: user?.totalLabelsCreated?.toString() || '0', 
      change: user?.totalLabelsCreated > 0 ? '+' + Math.min(user.totalLabelsCreated, 12) + '%' : '0%', 
      icon: <Printer className="h-8 w-8" /> 
    },
    { 
      name: 'Plantillas Activas', 
      value: user?.templatesUsed?.toString() || '0', 
      change: user?.templatesUsed > 0 ? '+' + user.templatesUsed : '0', 
      icon: <Edit3 className="h-8 w-8" /> 
    },
    { 
      name: 'Impresiones Este Mes', 
      value: user?.totalPrints?.toString() || '0', 
      change: user?.totalPrints > 0 ? '+' + Math.min(user.totalPrints, 23) + '%' : '0%', 
      icon: <TrendingUp className="h-8 w-8" /> 
    },
    { 
      name: 'Tiempo Ahorrado', 
      value: user?.timesSaved > 0 ? user.timesSaved + 'h' : '0h', 
      change: user?.timesSaved > 0 ? '+' + user.timesSaved + 'h' : '0h', 
      icon: <BarChart3 className="h-8 w-8" /> 
    },
  ];

  // Función para formatear tiempo relativo
  const getRelativeTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'hace unos minutos';
    if (diffInHours < 24) return `hace ${diffInHours} hora${diffInHours > 1 ? 's' : ''}`;
    if (diffInHours < 48) return 'ayer';
    return `hace ${Math.floor(diffInHours / 24)} días`;
  };

  // Filtrar y ordenar plantillas
  const filteredAndSortedTemplates = userTemplates
    .filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'date':
          comparison = new Date(a.lastUsed || a.createdAt).getTime() - new Date(b.lastUsed || b.createdAt).getTime();
          break;
        case 'uses':
          comparison = (a.uses || 0) - (b.uses || 0);
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  const canCreateMore = user?.plan === 'free' ? (user.templatesUsed || 0) < (user.maxTemplates || 1) : true;

  // Handlers
  const handleCreateTemplate = () => {
    setFormMode('create');
    setSelectedTemplate(null);
    setShowTemplateForm(true);
  };

  const handleEditTemplate = (template: any) => {
    setFormMode('edit');
    setSelectedTemplate(template);
    setShowTemplateForm(true);
  };

  const handleViewTemplate = (template: any) => {
    setSelectedTemplate(template);
    setShowTemplateViewer(true);
  };

  const handleDeleteTemplate = (template: any) => {
    setSelectedTemplate(template);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedTemplate) return;
    
    setIsDeleting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      removeTemplate(selectedTemplate.id);
      toast.success('Plantilla movida a la papelera');
      setShowDeleteModal(false);
      setSelectedTemplate(null);
    } catch (error) {
      toast.error('Error al eliminar la plantilla');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDuplicateTemplate = (template: any) => {
    duplicateTemplate(template.id);
    toast.success('Plantilla duplicada exitosamente');
  };

  const handlePrintTemplate = (templateName: string) => {
    incrementStat('totalPrints', 10);
    incrementStat('timesSaved', 2);
    addActivity({
      action: 'Imprimiste',
      item: `10 etiquetas de "${templateName}"`,
      type: 'print'
    });
    toast.success('Enviando a imprimir...');
  };

  const handleCreateSampleTemplate = () => {
    const sampleTemplate = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'Mi Primera Plantilla',
      category: 'food',
      description: 'Plantilla de ejemplo para productos de panadería',
      width: 50,
      height: 30,
      fields: ['nombre', 'precio', 'fecha'],
      lastUsed: new Date().toISOString().split('T')[0],
      uses: 1,
      preview: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1',
    };
    
    addTemplate(sampleTemplate);
    incrementStat('totalLabelsCreated');
    toast.success('Plantilla de ejemplo creada');
  };

  const handleSort = (newSortBy: 'name' | 'date' | 'uses') => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('desc');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              ¡Hola, {user?.name}! 👋
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              {userTemplates.length === 0 
                ? 'Bienvenido a ThermalPrint Pro. Crea tu primera plantilla para comenzar.'
                : 'Aquí tienes un resumen de tu actividad y plantillas'
              }
            </p>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">{stat.change} este mes</p>
                </div>
                <div className="text-primary-600 dark:text-primary-400">
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Templates Section */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-0">
                  Mis Plantillas
                </h2>
                
                {canCreateMore ? (
                  <button
                    onClick={handleCreateTemplate}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Nueva Plantilla
                  </button>
                ) : (
                  <div className="text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Has alcanzado el límite del plan gratuito</p>
                    <Link
                      to="/pricing"
                      className="bg-accent-600 hover:bg-accent-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
                    >
                      Actualizar Plan
                    </Link>
                  </div>
                )}
              </div>

              {/* Search, Filter and Sort - Solo mostrar si hay plantillas */}
              {userTemplates.length > 0 && (
                <div className="space-y-4 mb-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Buscar plantillas..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="all">Todas las categorías</option>
                      <option value="food">Alimentación</option>
                      <option value="retail">Retail</option>
                      <option value="pharmacy">Farmacia</option>
                      <option value="general">General</option>
                    </select>
                  </div>

                  {/* Sort Options */}
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Ordenar por:</span>
                    <div className="flex space-x-2">
                      {[
                        { key: 'name', label: 'Nombre' },
                        { key: 'date', label: 'Fecha' },
                        { key: 'uses', label: 'Uso' }
                      ].map(({ key, label }) => (
                        <button
                          key={key}
                          onClick={() => handleSort(key as any)}
                          className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-sm transition-colors ${
                            sortBy === key
                              ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                        >
                          <span>{label}</span>
                          {sortBy === key && (
                            sortOrder === 'asc' ? <SortAsc className="h-3 w-3" /> : <SortDesc className="h-3 w-3" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Templates Grid o Empty State */}
              {userTemplates.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 dark:text-gray-500 mb-4">
                    <FileText className="h-16 w-16 mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Aún no posees plantillas
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Haz click en "Nueva Plantilla" para comenzar a hacer uso de estas
                  </p>
                  {canCreateMore && (
                    <div className="space-y-3">
                      <button
                        onClick={handleCreateTemplate}
                        className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Crear Primera Plantilla
                      </button>
                      <div className="text-sm text-gray-500 dark:text-gray-400">o</div>
                      <button
                        onClick={handleCreateSampleTemplate}
                        className="bg-secondary-600 hover:bg-secondary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
                      >
                        <Edit3 className="h-4 w-4 mr-2" />
                        Crear Plantilla de Ejemplo
                      </button>
                    </div>
                  )}
                </div>
              ) : filteredAndSortedTemplates.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 dark:text-gray-500 mb-4">
                    <Search className="h-16 w-16 mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    No se encontraron plantillas
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Prueba ajustando los filtros de búsqueda
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredAndSortedTemplates.map((template, index) => (
                    <motion.div
                      key={template.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800 cursor-pointer"
                      onClick={() => handleViewTemplate(template)}
                    >
                      <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg mb-3 overflow-hidden">
                        <img
                          src={template.preview}
                          alt={template.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{template.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        Usado {template.uses || 0} veces • {template.lastUsed}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          template.category === 'food' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
                          template.category === 'retail' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300' :
                          'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                        }`}>
                          {template.category}
                        </span>
                        <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                          <button 
                            onClick={() => handleViewTemplate(template)}
                            className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                            title="Vista previa"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleEditTemplate(template)}
                            className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                            title="Editar"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDuplicateTemplate(template)}
                            className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                            title="Duplicar"
                          >
                            <Copy className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handlePrintTemplate(template.name)}
                            className="p-1 text-gray-400 hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors"
                            title="Imprimir"
                          >
                            <Printer className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteTemplate(template)}
                            className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Status */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Estado de la Cuenta</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Plan Actual</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    user?.plan === 'free' ? 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300' :
                    user?.plan === 'pro' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300' :
                    'bg-accent-100 dark:bg-accent-900/30 text-accent-800 dark:text-accent-300'
                  }`}>
                    {user?.plan?.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Plantillas Usadas</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {user?.templatesUsed || 0}/{user?.plan === 'free' ? user?.maxTemplates : '∞'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300" 
                    style={{ 
                      width: user?.plan === 'free' 
                        ? `${((user?.templatesUsed || 0) / (user?.maxTemplates || 1)) * 100}%` 
                        : '100%'
                    }}
                  ></div>
                </div>
              </div>
              {user?.plan === 'free' && (
                <Link
                  to="/pricing"
                  className="w-full mt-4 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors text-center block"
                >
                  Actualizar Plan
                </Link>
              )}
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Actividad Reciente</h3>
              
              {recentActivity.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-gray-400 dark:text-gray-500 mb-3">
                    <Clock className="h-12 w-12 mx-auto" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Aún no posees actividad reciente
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    Crea tu primera plantilla para ver tu actividad aquí
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        activity.type === 'create' ? 'bg-secondary-500' :
                        activity.type === 'edit' ? 'bg-primary-500' :
                        activity.type === 'print' ? 'bg-accent-500' :
                        activity.type === 'share' ? 'bg-blue-500' :
                        'bg-red-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">
                          <span className="font-medium">{activity.action}</span> {activity.item}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {getRelativeTime(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Acciones Rápidas</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center">
                  <Download className="h-4 w-4 mr-3" />
                  Exportar todas las plantillas
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center">
                  <Users className="h-4 w-4 mr-3" />
                  Invitar a mi equipo
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center">
                  <Printer className="h-4 w-4 mr-3" />
                  Configurar impresora
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <TemplateForm
        isOpen={showTemplateForm}
        onClose={() => setShowTemplateForm(false)}
        template={selectedTemplate}
        mode={formMode}
      />

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        templateName={selectedTemplate?.name || ''}
        isDeleting={isDeleting}
      />

      <TemplateViewer
        isOpen={showTemplateViewer}
        onClose={() => setShowTemplateViewer(false)}
        template={selectedTemplate}
        onEdit={() => {
          setShowTemplateViewer(false);
          handleEditTemplate(selectedTemplate);
        }}
        onDuplicate={() => {
          handleDuplicateTemplate(selectedTemplate);
          setShowTemplateViewer(false);
        }}
        onPrint={() => {
          handlePrintTemplate(selectedTemplate?.name);
          setShowTemplateViewer(false);
        }}
      />
    </div>
  );
};

export default DashboardPage;