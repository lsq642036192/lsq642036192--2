import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Target, Flag, Clock } from 'lucide-react';
import { TIMELINE } from '../constants';

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'intro' | 'history'>('intro');

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-primary-900 text-white py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">组织介绍</h1>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            中国华能集团旗下新能源业务平台，致力于清洁能源开发与运营
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-xl shadow-sm inline-flex">
            <button
              onClick={() => setActiveTab('intro')}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'intro' ? 'bg-primary-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              公司简介
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'history' ? 'bg-primary-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              发展历程
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'intro' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <Building2 className="mr-3 text-primary-600" size={32} />
                关于华能（天津）
              </h2>
              <div className="prose text-gray-600 leading-relaxed">
                <p className="mb-4">
                  华能（天津）清洁能源有限公司成立于2022年4月28日，注册资本8290.56万元人民币。公司是中国华能集团有限公司旗下新能源业务平台之一，坐落于天津经济技术开发区泰达MSD-H区双碳大厦。
                </p>
                <p className="mb-4">
                  公司主营风力发电、太阳能发电等清洁能源业务，拥有发电业务、输电业务、供（配）电业务许可资质。我们不仅提供电力，更提供包括工程技术服务、合同能源管理、储能技术服务在内的综合能源解决方案。
                </p>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-primary-600 mt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Target className="mr-2" /> 企业文化
                  </h3>
                  <ul className="space-y-3">
                    <li><strong className="text-primary-700">使命：</strong> 践行华能"三色公司"使命，提供清洁、高效能源。</li>
                    <li><strong className="text-primary-700">愿景：</strong> 成为华北地区清洁能源标杆企业。</li>
                    <li><strong className="text-primary-700">价值观：</strong> 安全、绿色、高效、创新。</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary-200 rounded-2xl transform rotate-3"></div>
              <img 
                src="https://picsum.photos/id/192/800/800" 
                alt="Company Building" 
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-square"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative border-l-4 border-primary-200 pl-8 py-4 space-y-12">
              {TIMELINE.map((event, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-primary-600 border-4 border-white shadow-sm group-hover:scale-125 transition-transform" />
                  <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                    <div className="flex items-center mb-2">
                      <Clock size={16} className="text-primary-500 mr-2" />
                      <span className="text-primary-700 font-bold">{event.year}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default About;
