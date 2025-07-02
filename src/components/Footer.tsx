import React from 'react';
import { Link } from 'react-router-dom';
import { Printer, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Printer className="h-8 w-8 text-primary-400" />
              <span className="text-xl font-bold">ThermalPrint Pro</span>
            </div>
            <p className="text-gray-300 dark:text-gray-400 mb-4">
              La plataforma más completa para crear, personalizar e imprimir etiquetas térmicas 
              profesionales para tu negocio. Compatible con cualquier impresora térmica.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center text-gray-300 dark:text-gray-400">
                <Mail className="h-4 w-4 mr-2" />
                <span>soporte@thermalprint.pro</span>
              </div>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Producto</h3>
            <ul className="space-y-2">
              <li><Link to="/pricing" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Precios</Link></li>
              <li><Link to="/features" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Características</Link></li>
              <li><Link to="/templates" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Plantillas</Link></li>
              <li><Link to="/integrations" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Integraciones</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Soporte</h3>
            <ul className="space-y-2">
              <li><Link to="/help" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Centro de Ayuda</Link></li>
              <li><Link to="/docs" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Documentación</Link></li>
              <li><Link to="/contact" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Contacto</Link></li>
              <li><Link to="/status" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors">Estado del Servicio</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 ThermalPrint Pro. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacidad
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
              Términos
            </Link>
            <Link to="/cookies" className="text-gray-400 hover:text-white text-sm transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;