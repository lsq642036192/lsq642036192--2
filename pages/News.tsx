import React, { useState } from 'react';
import { NEWS_DATA } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

const News: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Company' | 'Industry' | 'Notice'>('All');

  const filteredNews = filter === 'All' 
    ? NEWS_DATA 
    : NEWS_DATA.filter(item => item.category === filter);

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">新闻中心</h1>
          <p className="text-gray-600">实时掌握企业动态与行业资讯</p>
        </div>

        {/* Filter */}
        <div className="flex justify-center mb-12 flex-wrap gap-4">
          {['All', 'Company', 'Industry', 'Notice'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === cat 
                  ? 'bg-primary-600 text-white shadow-lg scale-105' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat === 'All' ? '全部' : cat === 'Company' ? '公司新闻' : cat === 'Industry' ? '行业动态' : '通知公告'}
            </button>
          ))}
        </div>

        {/* News List */}
        <div className="space-y-6 max-w-5xl mx-auto">
          <AnimatePresence mode='wait'>
            {filteredNews.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                layout
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow flex flex-col md:flex-row group cursor-pointer"
              >
                <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                        item.category === 'Company' ? 'bg-blue-50 text-blue-600' :
                        item.category === 'Industry' ? 'bg-green-50 text-green-600' :
                        'bg-orange-50 text-orange-600'
                      }`}>
                        {item.category === 'Company' ? '公司新闻' : item.category === 'Industry' ? '行业动态' : '通知公告'}
                      </span>
                      <span className="flex items-center"><Calendar size={14} className="mr-1"/> {item.date}</span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <span className="text-primary-600 font-medium flex items-center group-hover:translate-x-2 transition-transform">
                      阅读详情 <ArrowRight size={16} className="ml-1" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default News;
