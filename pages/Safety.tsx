import React from 'react';
import { AlertTriangle, ShieldCheck, LifeBuoy, CheckCircle } from 'lucide-react';

const Safety: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-12 shadow-sm">
          <div className="flex items-start">
            <AlertTriangle className="text-red-500 mr-4 shrink-0" size={32} />
            <div>
              <h2 className="text-xl font-bold text-red-700 mb-2">最新安全生产提醒</h2>
              <p className="text-red-600">
                近期气温变化较大，请各部门做好设备防冻保温工作。定于12月25日进行全厂安全大检查，请提前做好自查自纠。
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Management System */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <ShieldCheck className="mr-3 text-primary-600" /> 安全管理体系
            </h2>
            <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
              <div className="relative pl-8 border-l-2 border-primary-200">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-600"></div>
                <h3 className="font-bold text-lg mb-2">一级：安全生产责任制</h3>
                <p className="text-gray-600 text-sm">明确各级管理人员和岗位人员的安全职责，形成全员参与的责任网络。</p>
              </div>
              <div className="relative pl-8 border-l-2 border-primary-200">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-600"></div>
                <h3 className="font-bold text-lg mb-2">二级：安全专项预案</h3>
                <p className="text-gray-600 text-sm">包括火灾、设备故障、自然灾害等专项预案，定期演练。</p>
              </div>
              <div className="relative pl-8 border-l-2 border-primary-200">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-600"></div>
                <h3 className="font-bold text-lg mb-2">三级：安全巡查评估</h3>
                <p className="text-gray-600 text-sm">实行日常、专项、季节性相结合的检查机制，隐患整改闭环率100%。</p>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <LifeBuoy className="mr-3 text-red-500" /> 应急与环保
            </h2>
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-red-500">
                <h3 className="font-bold text-lg mb-4">应急联系电话</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="text-gray-600">应急值班室</span>
                    <span className="font-mono font-bold text-lg text-red-600">022-8888-1111</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="text-gray-600">医疗急救</span>
                    <span className="font-mono font-bold text-lg">120</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-600">火警</span>
                    <span className="font-mono font-bold text-lg">119</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-green-500">
                <h3 className="font-bold text-lg mb-4">环保承诺</h3>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-green-500 shrink-0 mt-1" />
                  <p className="text-gray-600 text-sm">所有发电项目严格执行超低排放标准，风电光伏项目运行过程零排放，全过程注重生态保护与植被恢复。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Safety;
