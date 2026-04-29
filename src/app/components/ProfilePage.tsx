import { Navigation } from './Navigation';
import { User, Calendar, FileText, TrendingUp, Clock, Briefcase, Award, Building2, Mail, Phone, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';

const historyData = [
  {
    id: 1,
    fileName: 'kidney_scan_001.dcm',
    mode: '肾脏肿瘤',
    date: '2026-03-05 14:32',
    confidence: 96.2,
    status: '已完成',
  },
  {
    id: 2,
    fileName: 'colon_image_042.nii',
    mode: '结肠息肉',
    date: '2026-03-04 10:15',
    confidence: 94.8,
    status: '已完成',
  },
  {
    id: 3,
    fileName: 'kidney_scan_002.dcm',
    mode: '肾脏肿瘤',
    date: '2026-03-03 16:48',
    confidence: 93.5,
    status: '已完成',
  },
  {
    id: 4,
    fileName: 'colon_image_043.png',
    mode: '结肠息肉',
    date: '2026-03-02 09:22',
    confidence: 95.8,
    status: '已完成',
  },
  {
    id: 5,
    fileName: 'kidney_scan_003.nii',
    mode: '肾脏肿瘤',
    date: '2026-03-01 13:55',
    confidence: 97.1,
    status: '已完成',
  },
];

export function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2" style={{ color: '#074799' }}>个人中心</h1>
          <p className="text-gray-600">管理您的账户信息和历史记录</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* 用户信息卡片 */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>个人信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center">
                <Avatar className="w-24 h-24 mb-4">
                  <AvatarImage src="/头像.webp" alt="陈医生" className="object-cover object-center" style={{ objectPosition: 'center 2%', transform: 'scale(1.25)' }} />
                  <AvatarFallback className="text-white text-2xl" style={{ backgroundColor: '#074799' }}>陈医</AvatarFallback>
                </Avatar>
                <h3 className="text-xl mb-1">陈医生</h3>
                <p className="text-sm text-gray-600">chendoc@hospital.com</p>
              </div>

              <div className="space-y-3 pt-4 border-t">
                <div className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4" style={{ color: '#074799' }} />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">所属科室</p>
                    <p className="text-sm">泌尿外科</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-4 h-4" style={{ color: '#074799' }} />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">职称职位</p>
                    <p className="text-sm">副主任医师</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="w-4 h-4" style={{ color: '#074799' }} />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">工作单位</p>
                    <p className="text-sm">湘潭大学附属中心医院</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4" style={{ color: '#074799' }} />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">电子邮箱</p>
                    <p className="text-sm">chendoc@hospital.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4" style={{ color: '#074799' }} />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">电话号码</p>
                    <p className="text-sm">138-xxxx-8888</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4" style={{ color: '#074799' }} />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">所属城市</p>
                    <p className="text-sm">湖南 · 湘潭</p>
                  </div>
                </div>

                <div className="pt-3 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">用户ID</span>
                    <span className="text-sm">UID-2024-001</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">注册时间</span>
                  <span className="text-sm">2024-01-15</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">账户类型</span>
                  <Badge style={{ backgroundColor: '#074799' }} className="text-white">专业版</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 右侧栏 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 统计信息 */}
            <Card>
              <CardHeader>
                <CardTitle>使用统计</CardTitle>
                <CardDescription>您的分析活动概览</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <FileText className="w-8 h-8 mx-auto mb-2" style={{ color: '#074799' }} />
                    <p className="text-2xl mb-1" style={{ color: '#074799' }}>357</p>
                    <p className="text-xs text-gray-600">总分析次数</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <TrendingUp className="w-8 h-8 mx-auto mb-2" style={{ color: '#074799' }} />
                    <p className="text-2xl mb-1" style={{ color: '#074799' }}>95.2%</p>
                    <p className="text-xs text-gray-600">平均置信度</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <Calendar className="w-8 h-8 mx-auto mb-2" style={{ color: '#074799' }} />
                    <p className="text-2xl mb-1" style={{ color: '#074799' }}>68</p>
                    <p className="text-xs text-gray-600">本月分析</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <Clock className="w-8 h-8 mx-auto mb-2" style={{ color: '#074799' }} />
                    <p className="text-2xl mb-1" style={{ color: '#074799' }}>1.8s</p>
                    <p className="text-xs text-gray-600">平均耗时</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">肾脏肿瘤</span>
                      <span className="text-sm" style={{ color: '#074799' }}>218次</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full" style={{ width: '61%', backgroundColor: '#074799' }}></div>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">结肠息肉</span>
                      <span className="text-sm" style={{ color: '#074799' }}>139次</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full" style={{ width: '39%', backgroundColor: '#0ea5e9' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 历史记录 */}
            <Card>
              <CardHeader>
                <CardTitle>分析历史记录</CardTitle>
                <CardDescription>查看您最近的分析记录</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 text-sm text-gray-600">序号</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">文件名</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">分析模式</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">分析时间</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">置信度</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">状态</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-600">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historyData.map((item, index) => (
                        <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
                          <td className="py-4 px-4 text-sm">{index + 1}</td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              <FileText className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{item.fileName}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <Badge
                              variant="outline"
                              style={item.mode === '肾脏肿瘤' ? { color: '#074799', borderColor: '#074799' } : { color: '#0ea5e9', borderColor: '#0ea5e9' }}
                            >
                              {item.mode}
                            </Badge>
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-600">{item.date}</td>
                          <td className="py-4 px-4">
                            <span
                              className="text-sm px-3 py-1 rounded-full"
                              style={{ backgroundColor: '#e0f2fe', color: '#074799' }}
                            >
                              {item.confidence.toFixed(1)}%
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <Badge variant="outline" className="text-green-700 border-green-700">
                              {item.status}
                            </Badge>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <button className="text-sm hover:underline whitespace-nowrap" style={{ color: '#074799' }}>
                              查看详情
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm text-gray-600">显示 1-5 条，共 357 条记录</p>
                  <div className="flex space-x-2">
                    <button className="px-4 py-2 border rounded hover:bg-gray-50 text-sm">
                      上一页
                    </button>
                    <button className="px-4 py-2 border rounded text-white text-sm" style={{ backgroundColor: '#074799' }}>
                      1
                    </button>
                    <button className="px-4 py-2 border rounded hover:bg-gray-50 text-sm">
                      2
                    </button>
                    <button className="px-4 py-2 border rounded hover:bg-gray-50 text-sm">
                      3
                    </button>
                    <button className="px-4 py-2 border rounded hover:bg-gray-50 text-sm">
                      下一页
                    </button>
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