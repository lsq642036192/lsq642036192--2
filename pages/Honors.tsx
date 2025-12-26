import React from 'react';
import { motion } from 'framer-motion';
import { HONORS_DATA } from '../constants';
import { Award, FileCheck } from 'lucide-react';

const Honors: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">荣誉与资质</h1>
          <p className="text-gray-600">专业认可，品质见证，不断追求卓越</p>
        </div>

        {/* Awards Section */}
        <section className="mb-20">
          <div className="flex items-center mb-8">
            <Award className="text-primary-600 mr-3" size={32} />
            <h2 className="text-2xl font-bold text-gray-900">获奖荣誉</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HONORS_DATA.map((honor, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={honor.image} alt={honor.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-primary-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
                    {honor.year}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{honor.title}</h3>
                  <p className="text-gray-600">{honor.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section>
          <div className="flex items-center mb-8">
            <FileCheck className="text-primary-600 mr-3" size={32} />
            <h2 className="text-2xl font-bold text-gray-900">资质认证</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               "电力业务许可证", 
               "ISO 50001 能源管理体系", 
               "高新技术企业认证", 
               "安全生产标准化三级企业"
             ].map((cert, idx) => (
               <motion.div
                 key={idx}
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 className="flex items-center p-4 bg-white rounded-lg shadow-sm border border-l-4 border-l-primary-500 border-gray-100"
               >
                 <div className="bg-green-50 p-2 rounded-full mr-3 text-green-600">
                   <FileCheck size={20} />
                 </div>
                 <span className="font-semibold text-gray-800">{cert}</span>
               </motion.div>
             ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Honors;
