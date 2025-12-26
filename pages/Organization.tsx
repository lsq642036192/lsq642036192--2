import React from 'react';
import { motion } from 'framer-motion';
import { DEPARTMENTS } from '../constants';
import { User, Phone, Mail } from 'lucide-react';

const Organization: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">组织架构 & 部门设置</h1>
          <p className="text-gray-600">高效的管理体系，保障企业稳健运行</p>
        </div>

        {/* Tree Chart Visualization */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-center mb-10 text-primary-800">组织结构图</h2>
          <div className="flex flex-col items-center">
            {/* Level 1 */}
            <div className="bg-primary-700 text-white px-8 py-4 rounded-lg shadow-lg font-bold text-lg mb-8 relative z-10 w-64 text-center">
              总经理
              <div className="absolute top-full left-1/2 w-0.5 h-8 bg-gray-300 -translate-x-1/2"></div>
            </div>

            {/* Level 2 Container */}
            <div className="flex flex-wrap justify-center gap-8 relative pt-8 border-t-2 border-gray-300 w-full max-w-5xl">
               {/* Vertical Connector Fix */}
               <div className="absolute -top-8 left-1/2 w-0.5 h-8 bg-gray-300 -translate-x-1/2"></div>
               
               {DEPARTMENTS.map((dept, idx) => (
                  <div key={idx} className="flex flex-col items-center relative">
                     <div className="absolute -top-8 left-1/2 w-0.5 h-8 bg-gray-300 -translate-x-1/2"></div>
                     <div className="bg-white border-t-4 border-primary-500 p-4 rounded-lg shadow-md w-48 text-center hover:scale-105 transition-transform">
                        <h3 className="font-bold text-gray-800">{dept.name}</h3>
                     </div>
                  </div>
               ))}
            </div>
          </div>
        </section>

        {/* Department Details Grid */}
        <h2 className="text-2xl font-bold text-center mb-10 text-primary-800">部门职能详情</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-primary-50 rounded-full text-primary-600 mr-4">
                  <dept.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{dept.name}</h3>
              </div>
              <p className="text-gray-600 mb-6 min-h-[48px]">{dept.description}</p>
              
              <div className="space-y-2 text-sm text-gray-500 border-t pt-4">
                <div className="flex items-center">
                  <Phone size={14} className="mr-2" /> {dept.contact}
                </div>
                <div className="flex items-center">
                  <Mail size={14} className="mr-2" /> {dept.email}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Organization;
