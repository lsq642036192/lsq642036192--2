import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, TrendingUp, Users, Leaf, Globe } from 'lucide-react';
import { STATISTICS, NEWS_DATA } from '../constants';

const Home: React.FC = () => {
  const advantages = [
    { title: "安全为本", desc: "三级安全管理体系，保障生产零事故", icon: Shield },
    { title: "绿色发展", desc: "致力于清洁能源开发，助力双碳目标", icon: Leaf },
    { title: "技术创新", desc: "运用大数据与智能控制，提升能效", icon: Zap },
    { title: "高效运营", desc: "专业化运维团队，最大化资产价值", icon: TrendingUp },
    { title: "专业团队", desc: "汇聚行业精英，打造一流能源企业", icon: Users },
    { title: "社会责任", desc: "服务地方经济，践行央企担当", icon: Globe },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/16/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-800/40" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-white pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-4 border border-white/30">
              引领绿色能源新未来
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              清洁能源 <br />
              <span className="text-secondary">驱动无限可能</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              华能（天津）清洁能源有限公司致力于风电、光伏等新能源技术的研发与应用，为天津及华北地区提供清洁、高效、可持续的能源解决方案。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/about" className="px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-bold transition-all shadow-lg hover:shadow-primary-600/50 flex items-center justify-center">
                了解更多 <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/contact" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-lg font-bold transition-all flex items-center justify-center">
                联系我们
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Animated Elements */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-50 to-transparent z-10" />
      </section>

      {/* Statistics Section */}
      <section className="py-12 -mt-20 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATISTICS.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass bg-white p-6 rounded-xl shadow-xl text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="inline-flex p-3 bg-primary-50 rounded-full text-primary-600 mb-3">
                  <stat.icon size={28} />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Advantages */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">核心优势</h2>
            <div className="w-20 h-1.5 bg-primary-600 mx-auto rounded-full" />
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              依托华能集团强大背景，结合区域资源优势，打造极具竞争力的新能源企业
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((adv, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-100"
              >
                <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  <adv.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{adv.title}</h3>
                <p className="text-gray-600 leading-relaxed">{adv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">重点项目</h2>
              <div className="w-20 h-1.5 bg-primary-600 rounded-full" />
            </div>
            <Link to="/news" className="text-primary-600 font-semibold hover:text-primary-700 mt-4 md:mt-0 flex items-center">
              查看更多 <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Mock Projects */}
            {[
              { title: "天津港零碳港区", img: "https://picsum.photos/id/49/600/800", cat: "风电/光伏" },
              { title: "滨海新区风电场", img: "https://picsum.photos/id/54/600/800", cat: "风力发电" },
              { title: "宁河区光伏基地", img: "https://picsum.photos/id/66/600/800", cat: "太阳能" },
              { title: "静海区储能电站", img: "https://picsum.photos/id/76/600/800", cat: "储能技术" }
            ].map((project, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="relative h-96 rounded-xl overflow-hidden cursor-pointer group shadow-lg"
              >
                <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="text-secondary text-sm font-bold uppercase tracking-wider mb-2 block">{project.cat}</span>
                  <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
           <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">新闻动态</h2>
            <div className="w-20 h-1.5 bg-primary-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS_DATA.slice(0, 3).map((news) => (
              <div key={news.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                <div className="h-48 overflow-hidden">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <span className="bg-primary-50 text-primary-700 px-2 py-1 rounded">{news.category}</span>
                    <span>{news.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 hover:text-primary-600 transition-colors">
                    <Link to="/news">{news.title}</Link>
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
                    {news.description}
                  </p>
                  <Link to="/news" className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center mt-auto">
                    阅读全文 <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">携手共创绿色未来</h2>
          <p className="text-primary-100 text-xl max-w-2xl mx-auto mb-10">
            我们期待与您合作，共同推动清洁能源技术的发展与应用。
          </p>
          <Link to="/contact" className="inline-block px-10 py-4 bg-white text-primary-900 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-2xl">
            立即联系
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
