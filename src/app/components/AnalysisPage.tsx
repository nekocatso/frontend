import { useState, useCallback } from 'react';
import { Navigation } from './Navigation';
import { useNavigate } from 'react-router';
import { Upload, FileImage, AlertCircle, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

export function AnalysisPage() {
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<'kidney' | 'colon'>('kidney');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      setUploadedFile(files[0]);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setUploadedFile(files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!uploadedFile) return;

    setIsProcessing(true);
    // 模拟分析过程
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/results', { state: { mode: selectedMode, fileName: uploadedFile.name } });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2" style={{ color: '#004AAD' }}>影像分析</h1>
          <p className="text-gray-600">上传医学影像并选择分析模式</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：模式选择 */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>分析模式</CardTitle>
                <CardDescription>选择您要进行的分析类型</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedMode} onValueChange={(value) => setSelectedMode(value as 'kidney' | 'colon')}>
                  <div className="space-y-4">
                    <div
                      className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${selectedMode === 'kidney'
                        ? 'border-opacity-100 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                        }`}
                      style={selectedMode === 'kidney' ? { borderColor: '#004AAD' } : {}}
                      onClick={() => setSelectedMode('kidney')}
                    >
                      <RadioGroupItem value="kidney" id="kidney" className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor="kidney" className="cursor-pointer">
                          <div className="mb-1" style={{ color: '#004AAD' }}>肾脏肿瘤</div>
                          <p className="text-sm text-gray-600">
                            自动识别和分割肾脏肿瘤区域，提供精确的体积测量
                          </p>
                        </Label>
                      </div>
                    </div>

                    <div
                      className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${selectedMode === 'colon'
                        ? 'border-opacity-100 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                        }`}
                      style={selectedMode === 'colon' ? { borderColor: '#004AAD' } : {}}
                      onClick={() => setSelectedMode('colon')}
                    >
                      <RadioGroupItem value="colon" id="colon" className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor="colon" className="cursor-pointer">
                          <div className="mb-1" style={{ color: '#004AAD' }}>结肠息肉</div>
                          <p className="text-sm text-gray-600">
                            智能检测结肠息肉位置，辅助早期诊断和治疗
                          </p>
                        </Label>
                      </div>
                    </div>

                    {/* 即将上线的选项 - 肝脏病灶检测 */}
                    <div
                      className="relative flex items-start space-x-3 p-4 rounded-lg border-2 border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed"
                    >
                      <div className="w-5 h-5 mt-1 rounded-full border-2 border-gray-300 bg-gray-100"></div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="text-gray-500">肝脏病灶检测</div>
                          <span
                            className="px-2 py-0.5 text-xs rounded-full text-white"
                            style={{ backgroundColor: '#004AAD' }}
                          >
                            即将上线
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          基于自适应架构，实现肝部占位性病变精准识别
                        </p>
                        <p className="text-xs text-gray-400 mt-2 italic">敬请期待</p>
                      </div>
                    </div>

                    {/* 即将上线的选项 - 胰脾多脏器分析 */}
                    <div
                      className="relative flex items-start space-x-3 p-4 rounded-lg border-2 border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed"
                    >
                      <div className="w-5 h-5 mt-1 rounded-full border-2 border-gray-300 bg-gray-100"></div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="text-gray-500">胰脾多脏器分析</div>
                          <span
                            className="px-2 py-0.5 text-xs rounded-full text-white"
                            style={{ backgroundColor: '#004AAD' }}
                          >
                            即将上线
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          腹部多脏器联合诊断，提供全方位影像评估
                        </p>
                        <p className="text-xs text-gray-400 mt-2 italic">敬请期待</p>
                      </div>
                    </div>
                  </div>
                </RadioGroup>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border" style={{ borderColor: '#004AAD' }}>
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#004AAD' }} />
                    <div className="text-sm text-gray-700">
                      <p className="mb-1">当前选择：<span style={{ color: '#004AAD' }}>
                        {selectedMode === 'kidney' ? '肾脏肿瘤' : '结肠息肉'}
                      </span></p>
                      <p className="text-xs text-gray-600">
                        支持格式：DICOM, NII, PNG, JPG
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧：文件上传 */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>上传影像文件</CardTitle>
                <CardDescription>拖拽文件到此处或点击选择文件</CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  onDragEnter={handleDragEnter}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${isDragging
                    ? 'border-opacity-100 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                    }`}
                  style={isDragging ? { borderColor: '#004AAD' } : {}}
                >
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleFileSelect}
                    accept=".dcm,.nii,.nii.gz,.png,.jpg,.jpeg"
                  />

                  {uploadedFile ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-center">
                        <FileImage className="w-16 h-16" style={{ color: '#004AAD' }} />
                      </div>
                      <div>
                        <p className="text-lg mb-1" style={{ color: '#004AAD' }}>{uploadedFile.name}</p>
                        <p className="text-sm text-gray-600">
                          大小: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => setUploadedFile(null)}
                        className="mt-4"
                      >
                        重新选择
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-center">
                        <Upload className="w-16 h-16 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-lg text-gray-700 mb-2">拖拽文件到此处</p>
                        <p className="text-sm text-gray-500 mb-4">或</p>
                        <label htmlFor="file-upload">
                          <Button
                            type="button"
                            onClick={() => document.getElementById('file-upload')?.click()}
                            style={{ backgroundColor: '#004AAD' }}
                            className="text-white"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            选择文件
                          </Button>
                        </label>
                      </div>
                      <p className="text-xs text-gray-500">
                        支持 DICOM (.dcm), NIfTI (.nii), 图像 (.png, .jpg) 格式
                      </p>
                    </div>
                  )}
                </div>

                {uploadedFile && (
                  <div className="mt-6">
                    <Button
                      onClick={handleAnalyze}
                      disabled={isProcessing}
                      className="w-full h-12 text-white"
                      style={{ backgroundColor: '#004AAD' }}
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          正在分析中...
                        </>
                      ) : (
                        <>
                          <FileImage className="w-5 h-5 mr-2" />
                          开始分析
                        </>
                      )}
                    </Button>
                  </div>
                )}

                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl mb-1" style={{ color: '#004AAD' }}>&#60;2s</p>
                    <p className="text-xs text-gray-600">平均分析时间</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl mb-1" style={{ color: '#004AAD' }}>96.2%</p>
                    <p className="text-xs text-gray-600">平均置信度</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl mb-1" style={{ color: '#004AAD' }}>357+</p>
                    <p className="text-xs text-gray-600">完成分析</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}