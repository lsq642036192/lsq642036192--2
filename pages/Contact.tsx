import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">联系我们</h1>
          <p className="text-gray-600">如有任何业务咨询或合作意向，请随时联系我们</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Info Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-primary-900 p-10 text-white">
              <h2 className="text-2xl font-bold mb-6">联系方式</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="mr-4 text-primary-400 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">公司地址</h3>
                    <p className="text-primary-100">天津经济技术开发区泰达MSD-H区双碳大厦3A层</p>
                    <p className="text-primary-100 text-sm mt-1">邮编：300457</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="mr-4 text-primary-400" />
                  <div>
                    <h3 className="font-semibold text-lg">联系电话</h3>
                    <p className="text-primary-100">022-####-#### (总机)</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="mr-4 text-primary-400" />
                  <div>
                    <h3 className="font-semibold text-lg">电子邮箱</h3>
                    <p className="text-primary-100">contact@huaneng.com.cn</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-4 text-primary-400" />
                  <div>
                    <h3 className="font-semibold text-lg">工作时间</h3>
                    <p className="text-primary-100">周一至周五: 9:00 - 17:00</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="h-64 bg-gray-200 relative">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/117.702,39.034,13,0,0/600x300?access_token=pk.mock')] bg-cover bg-center">
                  <div className="bg-white/90 p-4 rounded-lg shadow-lg text-center backdrop-blur-sm">
                     <MapPin className="text-red-500 mx-auto mb-2" size={32} />
                     <p className="font-bold text-gray-800">天津泰达MSD-H区</p>
                     <p className="text-xs text-gray-500">双碳大厦3A层</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">在线留言</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">姓名</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" placeholder="您的姓名" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">电话</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" placeholder="联系电话" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">邮箱</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" placeholder="electronic@mail.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">留言内容</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" placeholder="请输入您想咨询的内容..."></textarea>
              </div>
              <button type="button" className="w-full bg-primary-600 text-white font-bold py-4 rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30 flex justify-center items-center">
                <Send className="mr-2 h-5 w-5" /> 发送留言
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
