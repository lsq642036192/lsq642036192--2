import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, Phone, Mail, MapPin, Github, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS, COMPANY_NAME } from '../constants';

const Layout: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-primary-900/90 backdrop-blur-md shadow-lg py-2' 
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center">
            <NavLink to="/" className="flex items-center space-x-2 text-white group">
              <div className="bg-white/10 p-2 rounded-full group-hover:bg-white/20 transition-colors">
                <Leaf className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <span className="text-lg md:text-xl font-bold tracking-tight">{COMPANY_NAME}</span>
            </NavLink>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-white text-primary-800 shadow-md'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white p-2 focus:outline-none"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-primary-900 border-t border-primary-800 overflow-hidden"
            >
              <div className="flex flex-col p-4 space-y-2">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-white text-primary-900'
                          : 'text-white/80 hover:bg-primary-800 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6 text-primary-400">
                <Leaf className="w-6 h-6" />
                <span className="text-xl font-bold">{COMPANY_NAME}</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                致力于新能源技术研发与应用，推动绿色可持续发展。华能集团旗下核心清洁能源平台。
              </p>
              <div className="flex space-x-4">
                 <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors"><Linkedin size={20} /></a>
                 <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors"><Github size={20} /></a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">快速链接</h3>
              <ul className="space-y-3 text-gray-400">
                <li><NavLink to="/about" className="hover:text-primary-400 transition-colors">组织介绍</NavLink></li>
                <li><NavLink to="/honors" className="hover:text-primary-400 transition-colors">荣誉资质</NavLink></li>
                <li><NavLink to="/news" className="hover:text-primary-400 transition-colors">新闻动态</NavLink></li>
                <li><NavLink to="/safety" className="hover:text-primary-400 transition-colors">安全通知</NavLink></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">联系方式</h3>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary-400 shrink-0 mt-1" />
                  <span>天津经济技术开发区泰达MSD-H区双碳大厦3A层</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary-400 shrink-0" />
                  <span>022-####-####</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary-400 shrink-0" />
                  <span>contact@huaneng.com.cn</span>
                </li>
              </ul>
            </div>

            <div>
               <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">员工入口</h3>
               <ul className="space-y-3 text-gray-400">
                 <li><a href="#" className="hover:text-primary-400 transition-colors">OA 系统登录</a></li>
                 <li><a href="#" className="hover:text-primary-400 transition-colors">企业邮箱</a></li>
                 <li><a href="#" className="hover:text-primary-400 transition-colors">知识库</a></li>
               </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} 华能（天津）清洁能源有限公司. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
