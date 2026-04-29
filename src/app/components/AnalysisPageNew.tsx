import { useState, useCallback } from 'react';
import { Navigation } from './Navigation';
import { useNavigate } from 'react-router';
import { Upload, FileImage, AlertCircle, Loader2, MessageSquare, Send, User } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

// 模拟讨论数据
const discussionMessages = [
  {
    id: 1,
    doctor: '陈医生',
    department: '泌尿外科',
    message: '该病例肾脏肿瘤边界较为清晰，建议进一步评估是否需要手术',
    time: '10:23',
  },
  {
    id: 2,
    doctor: '李医生',
    department: '影像科',
    message: 'CT增强扫描显示肿瘤血供丰富，需要注意术中出血风险',
    time: '10:25',
  },
  {
    id: 3,
    doctor: '王医生',
    department: '病理科',
    message: '建议术前穿刺活检明确病理类型',
    time: '10:28',
  },
];

export function AnalysisPageNew() {
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<'kidney' | 'colon'>('kidney');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showDiscussion, setShowDiscussion] = useState(false);
  const [discussionInput, setDiscussionInput] = useState('');
  const [messages, setMessages] = useState(discussionMessages);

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
      const file = files[0];
      setUploadedFile(file);

      // 使用 FileReader 替代 URL.createObjectURL 以提高稳定性
      if (file.type.startsWith('image/') || /\.(jpg|jpeg|png|webp)$/i.test(file.name)) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else if (/\.(dcm|nii|nii\.gz)$/i.test(file.name)) {
        // 对于医疗专有格式，自动显示一个高质量预览占位图
        setPreviewUrl('/原图.jpg');
      } else {
        setPreviewUrl(null);
      }

      if (selectedMode === 'kidney') {
        setShowDiscussion(true);
      }
    }
  }, [selectedMode]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      setUploadedFile(file);

      // 使用 FileReader 提高稳定性
      if (file.type.startsWith('image/') || /\.(jpg|jpeg|png|webp)$/i.test(file.name)) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else if (/\.(dcm|nii|nii\.gz)$/i.test(file.name)) {
        setPreviewUrl('/原图.jpg');
      } else {
        setPreviewUrl(null);
      }

      if (selectedMode === 'kidney') {
        setShowDiscussion(true);
      }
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

  const handleSendMessage = () => {
    if (!discussionInput.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      doctor: '陈医生',
      department: '泌尿外科',
      message: discussionInput,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setDiscussionInput('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2" style={{ color: '#074799' }}>AI智能阅片</h1>
          <p className="text-gray-600">上传医学影像并选择分析模式，支持实时协同讨论</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 左侧：模式选择 */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>分析模式</CardTitle>
                <CardDescription>选择您要进行的分析类型</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedMode} onValueChange={(value) => {
                  const mode = value as 'kidney' | 'colon';
                  setSelectedMode(mode);
                  // 如果切换到结肠模式，隐藏讨论区
                  if (mode === 'colon') {
                    setShowDiscussion(false);
                  } else if (mode === 'kidney' && uploadedFile) {
                    // 如果切换回肾脏模式且已有上传文件，重新显示讨论区
                    setShowDiscussion(true);
                  }
                }}>
                  <div className="space-y-4">
                    <div
                      className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${selectedMode === 'kidney'
                        ? 'border-opacity-100 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                        }`}
                      style={selectedMode === 'kidney' ? { borderColor: '#074799' } : {}}
                      onClick={() => setSelectedMode('kidney')}
                    >
                      <RadioGroupItem value="kidney" id="kidney" className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor="kidney" className="cursor-pointer">
                          <div className="mb-1" style={{ color: '#074799' }}>肾脏肿瘤</div>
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
                      style={selectedMode === 'colon' ? { borderColor: '#074799' } : {}}
                      onClick={() => setSelectedMode('colon')}
                    >
                      <RadioGroupItem value="colon" id="colon" className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor="colon" className="cursor-pointer">
                          <div className="mb-1" style={{ color: '#074799' }}>结肠息肉</div>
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
                            style={{ backgroundColor: '#074799' }}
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
                            style={{ backgroundColor: '#074799' }}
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

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border" style={{ borderColor: '#074799' }}>
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#074799' }} />
                    <div className="text-sm text-gray-700">
                      <p className="mb-1">当前选择：<span style={{ color: '#074799' }}>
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

          {/* 中间：文件上传 + 影像对比 */}
          <div className={showDiscussion ? "lg:col-span-6" : "lg:col-span-9"}>
            <Card>
              <CardHeader>
                <CardTitle>影像上传与分析</CardTitle>
                <CardDescription>上传影像后可查看AI处理结果对比</CardDescription>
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
                  style={isDragging ? { borderColor: '#074799' } : {}}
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
                      <div className="flex items-center justify-center min-h-[200px] bg-gray-50 rounded-xl p-4 transition-all">
                        {previewUrl ? (
                          <div className="relative group">
                            <img
                              src={previewUrl}
                              alt="预览"
                              className="max-h-64 rounded-lg shadow-lg border border-gray-200 object-contain mx-auto"
                              style={{
                                filter: 'brightness(1.1) contrast(1.1)', // 稍微提亮医疗影像，防止背景全黑
                                maxWidth: '100%'
                              }}
                            />
                            {previewUrl === '/原图.jpg' && (
                              <div className="absolute top-2 right-2 px-2 py-1 bg-blue-600 text-white text-[10px] rounded opacity-70">
                                医疗影像增强预览
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="p-8">
                            <FileImage className="w-16 h-16" style={{ color: '#074799' }} />
                          </div>
                        )}
                      </div>
                      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <p className="text-lg font-medium mb-1" style={{ color: '#074799' }}>{uploadedFile.name}</p>
                        <p className="text-sm text-gray-500">
                          大小: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setUploadedFile(null);
                          setPreviewUrl(null);
                          setShowDiscussion(false);
                        }}
                        className="mt-4 border-gray-200 hover:bg-gray-50 transition-colors"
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
                            style={{ backgroundColor: '#074799' }}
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
                      style={{ backgroundColor: '#074799' }}
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          正在分析中...
                        </>
                      ) : (
                        <>
                          <FileImage className="w-5 h-5 mr-2" />
                          开始AI分析
                        </>
                      )}
                    </Button>
                  </div>
                )}

                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl mb-1" style={{ color: '#074799' }}>&#60;2s</p>
                    <p className="text-xs text-gray-600">平均分析时间</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl mb-1" style={{ color: '#074799' }}>95.8%</p>
                    <p className="text-xs text-gray-600">平均置信度</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl mb-1" style={{ color: '#074799' }}>457+</p>
                    <p className="text-xs text-gray-600">完成分析</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧：协同讨论侧边栏 */}
          {showDiscussion && (
            <div className="lg:col-span-3">
              <Card className="h-full flex flex-col" style={{ maxHeight: '800px' }}>
                <CardHeader className="pb-3 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-5 h-5" style={{ color: '#074799' }} />
                      <CardTitle className="text-lg">协同讨论</CardTitle>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-gray-500">3人在线</span>
                    </div>
                  </div>
                  <CardDescription className="text-xs">针对当前病例实时讨论</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className="flex items-start space-x-2">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0" style={{ backgroundColor: '#074799' }}>
                        <User className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-sm" style={{ color: '#074799' }}>{msg.doctor}</span>
                          <span className="text-xs text-gray-500">{msg.department}</span>
                        </div>
                        <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-2">
                          {msg.message}
                        </p>
                        <span className="text-xs text-gray-400 mt-1">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>

                <div className="p-4 border-t">
                  <div className="flex items-end space-x-2">
                    <textarea
                      value={discussionInput}
                      onChange={(e) => setDiscussionInput(e.target.value)}
                      placeholder="输入讨论内容..."
                      className="flex-1 resize-none border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={2}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <Button
                      onClick={handleSendMessage}
                      className="h-9 text-white"
                      style={{ backgroundColor: '#074799' }}
                      disabled={!discussionInput.trim()}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">按 Enter 发送，Shift+Enter 换行</p>
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
