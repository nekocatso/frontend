import { Navigation } from './Navigation';
import { useLocation, useNavigate } from 'react-router';
import { ArrowLeft, Download, Share2, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { useState } from 'react';

export function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { mode, fileName } = location.state || { mode: 'kidney', fileName: '未知文件' };
  const [analysisTask, setAnalysisTask] = useState<'translation' | 'segmentation'>('segmentation');

  const results = {
    kidney: {
      title: '肾脏肿瘤结果',
      inferenceTime: '124 ms',
      volume: '12.4 cm³',
      confidence: 94.2,
    },
    colon: {
      title: '结肠息肉结果',
      inferenceTime: '86 ms',
      volume: '3.2 cm³',
      confidence: 92.8,
    },
  };

  const result = mode === 'kidney' ? results.kidney : results.colon;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/analysis')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回分析
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2" style={{ color: '#074799' }}>分析结果</h1>
              <p className="text-gray-600">{fileName}</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                分享
              </Button>
              <Button style={{ backgroundColor: '#074799' }} className="text-white">
                <Download className="w-4 h-4 mr-2" />
                导出报告
              </Button>
            </div>
          </div>
        </div>

        {/* 成功提示 */}
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
          <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
          <div>
            <p className="text-green-800">分析完成</p>
            <p className="text-sm text-green-700">AI模型已成功完成影像分析，请查看详细结果</p>
          </div>
        </div>

        {/* 分析任务切换器 */}
        {mode === 'kidney' && (
          <Card className="mb-6">
            <CardHeader className="pb-4">
              <CardTitle>分析任务选择</CardTitle>
              <CardDescription>选择不同的AI分析模式查看结果</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-3">
                <Button
                  variant={analysisTask === 'translation' ? 'default' : 'outline'}
                  onClick={() => setAnalysisTask('translation')}
                  className="flex-1 h-auto py-4 px-6"
                  style={analysisTask === 'translation' ? { backgroundColor: '#074799' } : {}}
                >
                  <div className="text-center">
                    <div className={`text-base mb-1 ${analysisTask === 'translation' ? 'text-white' : ''}`} style={analysisTask === 'translation' ? {} : { color: '#074799' }}>
                      跨模态风格翻译
                    </div>
                    <div className={`text-xs ${analysisTask === 'translation' ? 'text-blue-100' : 'text-gray-600'}`}>
                      生成多序列MRI影像
                    </div>
                  </div>
                </Button>
                <Button
                  variant={analysisTask === 'segmentation' ? 'default' : 'outline'}
                  onClick={() => setAnalysisTask('segmentation')}
                  className="flex-1 h-auto py-4 px-6"
                  style={analysisTask === 'segmentation' ? { backgroundColor: '#074799' } : {}}
                >
                  <div className="text-center">
                    <div className={`text-base mb-1 ${analysisTask === 'segmentation' ? 'text-white' : ''}`} style={analysisTask === 'segmentation' ? {} : { color: '#074799' }}>
                      全病灶精准分割
                    </div>
                    <div className={`text-xs ${analysisTask === 'segmentation' ? 'text-blue-100' : 'text-gray-600'}`}>
                      自动识别病灶区域
                    </div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 跨模态风格翻译 - 四联影像矩阵 */}
        {mode === 'kidney' && analysisTask === 'translation' && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>跨模态MRI序列生成结果</CardTitle>
              <CardDescription>基于AIGC技术生成的多序列MRI影像</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* T1c 序列 */}
                <div className="space-y-2">
                  <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden relative group">
                    <img
                      src="/t1c.png"
                      alt="T1c序列"
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 px-2 py-1 rounded-md text-xs text-white" style={{ backgroundColor: 'rgba(7, 71, 153, 0.9)' }}>
                      生成
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm" style={{ color: '#074799' }}>T1c</p>
                    <p className="text-xs text-gray-500">对比增强T1</p>
                  </div>
                </div>

                {/* T2fs 序列 */}
                <div className="space-y-2">
                  <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden relative group">
                    <img
                      src="/t2fs.png"
                      alt="T2fs序列"
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 px-2 py-1 rounded-md text-xs text-white" style={{ backgroundColor: 'rgba(7, 71, 153, 0.9)' }}>
                      生成
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm" style={{ color: '#074799' }}>T2fs</p>
                    <p className="text-xs text-gray-500">脂肪抑制T2</p>
                  </div>
                </div>

                {/* T2h 序列 */}
                <div className="space-y-2">
                  <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden relative group">
                    <img
                      src="/t2h.png"
                      alt="T2h序列"
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 px-2 py-1 rounded-md text-xs text-white" style={{ backgroundColor: 'rgba(7, 71, 153, 0.9)' }}>
                      生成
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm" style={{ color: '#074799' }}>T2h</p>
                    <p className="text-xs text-gray-500">T2加权成像</p>
                  </div>
                </div>

                {/* DWI 序列 */}
                <div className="space-y-2">
                  <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden relative group">
                    <img
                      src="/dwi.png"
                      alt="DWI序列"
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 px-2 py-1 rounded-md text-xs text-white" style={{ backgroundColor: 'rgba(7, 71, 153, 0.9)' }}>
                      生成
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm" style={{ color: '#074799' }}>DWI</p>
                    <p className="text-xs text-gray-500">扩散加权成像</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border" style={{ borderColor: '#074799' }}>
                <h4 className="mb-2" style={{ color: '#074799' }}>生成式AI技术说明</h4>
                <p className="text-sm text-gray-700">
                  本系统采用先进的跨模态医学影像生成技术，基于单一序列CT影像，通过深度学习模型自动生成多种MRI序列影像（T1c、T2fs、T2h、DWI）。这些生成影像可辅助医生进行多角度诊断分析，提升诊断效率与准确性。
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 全病灶精准分割 - 影像对比 */}
        {analysisTask === 'segmentation' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>原始影像</CardTitle>
                <CardDescription>上传的医学影像原图</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden">
                  <img
                    src={mode === 'kidney' ? "/原图.jpg" : "/561image.png"}
                    alt="原始影像"
                    className="w-full h-full object-cover"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>分割结果</CardTitle>
                <CardDescription>AI自动分割标注的病灶区域</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden relative">
                  <img
                    src={mode === 'kidney' ? "/ChatGPT%20Image%202026%E5%B9%B43%E6%9C%8811%E6%97%A5%2009_01_19.png" : "/filled.jpg"}
                    alt="分割结果"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 bg-green-500 text-white text-sm rounded-full">
                    已标注
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* 分析参数 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>{result.title}</CardTitle>
              <CardDescription>详细的分析指标参数</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">模型置信度</span>
                  <span className="text-lg" style={{ color: '#074799' }}>{result.confidence.toFixed(1)}%</span>
                </div>
                <Progress value={result.confidence} className="h-2" />
                <p className="text-xs text-gray-500 mt-1">模型对检测结果的可信程度</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">推理耗时</span>
                  <span className="text-lg" style={{ color: '#074799' }}>{result.inferenceTime}</span>
                </div>
                <Progress value={90} className="h-2" />
                <p className="text-xs text-gray-500 mt-1">AI 模型的实时处理速度</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">病灶体积 / 面积</span>
                  <span className="text-lg" style={{ color: '#074799' }}>{result.volume}</span>
                </div>
                <Progress value={75} className="h-2" />
                <p className="text-xs text-gray-500 mt-1">自动估算的病灶物理尺寸</p>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">病灶体积</span>
                  <span className="text-xl" style={{ color: '#074799' }}>{result.volume}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>分析报告</CardTitle>
              <CardDescription>AI生成的诊断参考建议</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border" style={{ borderColor: '#074799' }}>
                <h4 className="mb-2" style={{ color: '#074799' }}>检测结果摘要</h4>
                <p className="text-sm text-gray-700">
                  {mode === 'kidney'
                    ? '在提交的肾脏CT影像中检测到疑似肿瘤区域。分割结果显示病灶位于右侧肾脏中部，体积约为12.4立方厘米。模型置信度高，建议结合临床进一步确认。'
                    : '在提交的结肠镜检查影像中检测到疑似息肉区域。分割结果显示息肉位于降结肠段，体积约为3.2立方厘米。模型实时分析性能稳定，检测结果可靠。'
                  }
                </p>
              </div>

              <div>
                <h4 className="mb-3 text-gray-700">关键指标解读</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 mt-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#074799' }}></div>
                    <div>
                      <p className="text-sm"><span className="font-medium">模型置信度 {result.confidence.toFixed(1)}%</span>：模型预测可信度高，对病灶区域的识别具有极高的确定性。</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 mt-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#074799' }}></div>
                    <div>
                      <p className="text-sm"><span className="font-medium">推理耗时 {result.inferenceTime}</span>：模型在边缘端/服务器上的实时响应速度，满足临床即时诊断的需求。</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 mt-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#074799' }}></div>
                    <div>
                      <p className="text-sm"><span className="font-medium">病灶体积 {result.volume}</span>：基于 3D 转换后的自动测量值，为临床手术规划提供量化参考指标。</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="mb-2 text-gray-700">医生建议</h4>
                <p className="text-sm text-gray-600">
                  以上分析结果仅供参考，不能替代专业医生的诊断。建议结合患者病史、临床症状及其他检查结果进行综合判断。如有疑问，请咨询专业医师。
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 操作按钮 */}
        <div className="flex justify-center space-x-4">
          <Button
            variant="outline"
            onClick={() => navigate('/analysis')}
            className="px-8"
          >
            继续分析
          </Button>
          <Button
            onClick={() => navigate('/profile')}
            style={{ backgroundColor: '#074799' }}
            className="text-white px-8"
          >
            保存到历史记录
          </Button>
        </div>
      </main>
    </div>
  );
}