import { Sparkles, Target, Zap } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from './ui/button';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#002a6b] via-[#074799] to-[#0066cc]">
      {/* 医学数据点阵背景装饰 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* 动态光晕效果 */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* 主要内容区域 */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* 左侧内容 */}
          <div className="space-y-8 text-white">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="text-sm text-blue-100">AI-Powered Medical Imaging Platform</span>
              </div>

              <h1 className="text-6xl lg:text-7xl leading-tight tracking-tight" style={{ fontFamily: 'serif' }}>
                影领腹地
                <br />
                <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  智诊全景
                </span>
              </h1>

              <p className="text-xl text-blue-100 tracking-wide" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                Intelligent Diagnosis Through Visual Intelligence
              </p>
            </div>

            <p className="text-lg text-blue-50 leading-relaxed max-w-xl">
              基于深度学习的医学影像智能分析系统，为临床诊断提供毫米级精准定位，
              守护每一位患者的健康安全。
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Button
                size="lg"
                className="bg-white text-[#074799] hover:bg-blue-50 px-8 h-14 text-lg shadow-2xl font-medium"
                onClick={() => navigate('/login')}
              >
                立即体验
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="relative border-2 border-white bg-transparent text-white hover:bg-white/10 px-8 h-14 text-lg backdrop-blur-sm font-medium flex items-center justify-center"
              >
                <span className="relative z-10">了解更多</span>
              </Button>
            </div>

            {/* 统计数据 */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-1">
                <div className="text-4xl">96.2<span className="text-2xl">%</span></div>
                <div className="text-sm text-blue-200">平均置信度</div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl">10<span className="text-2xl">万+</span></div>
                <div className="text-sm text-blue-200">分析案例</div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl">1.8<span className="text-2xl">s</span></div>
                <div className="text-sm text-blue-200">平均响应</div>
              </div>
            </div>
          </div>

          {/* 右侧：重叠医学影像卡片 */}
          <div className="relative h-[600px] hidden lg:block">
            {/* 卡片 B - 肠镜息肉（后层） */}
            <div className="absolute top-16 right-0 w-80 transform rotate-3 transition-transform hover:rotate-0 hover:scale-105 duration-300">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full">
                      结肠息肉分割
                    </span>
                  </div>
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src="/image_with_contour.png"
                      alt="结肠息肉分割"
                      className="w-full h-64 object-cover"
                    />
                    {/* 热力图模拟叠加 */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/30 via-orange-500/30 to-red-500/30 mix-blend-multiply"></div>
                    {/* AI 标注点 */}
                    <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                    <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-red-500 rounded-full"></div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-600">
                    <span>AI自动标注</span>
                    <span className="text-emerald-600">✓ 已完成</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 卡片 A - 肾脏MRI（前层） */}
            <div className="absolute top-0 left-0 w-80 transform -rotate-2 transition-transform hover:rotate-0 hover:scale-105 duration-300 z-10">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm px-3 py-1 bg-blue-100 text-[#074799] rounded-full">
                      肾脏肿瘤分割
                    </span>
                  </div>
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src="/kidney_tumor_overlay_fixed_900dpi.png"
                      alt="肾脏肿瘤分割"
                      className="w-full h-64 object-cover"
                    />
                    {/* 彩色热力分割掩码模拟 */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/40 via-blue-500/40 to-purple-500/40 mix-blend-screen"></div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-600">
                    <span>多模态分析</span>
                    <span className="text-blue-600">✓ 已完成</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 浮动数据标签已移除 */}
          </div>
        </div>

        {/* 底部特性区 */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 特性 1 */}
          <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="w-16 h-16 mb-6 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl text-white mb-3">生成式虚拟成像</h3>
              <p className="text-blue-100 leading-relaxed">
                跨模态翻译，守护国民肾脏安全
              </p>
              <div className="mt-4 h-1 w-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
            </div>
          </div>

          {/* 特性 2 */}
          <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="w-16 h-16 mb-6 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl text-white mb-3">毫米级病灶捕捉</h3>
              <p className="text-blue-100 leading-relaxed">
                锁定微小病变，阻断癌症进展
              </p>
              <div className="mt-4 h-1 w-16 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
            </div>
          </div>

          {/* 特性 3 */}
          <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-amber-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="w-16 h-16 mb-6 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl text-white mb-3">全场景极效部署</h3>
              <p className="text-blue-100 leading-relaxed">
                极致轻量化架构，赋能基层医疗体系
              </p>
              <div className="mt-4 h-1 w-16 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* 滚动提示 */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/60 animate-bounce">
          <span className="text-sm mb-2">向下滚动探索更多</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </div>
  );
}