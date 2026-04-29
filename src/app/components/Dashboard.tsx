import { Navigation } from './Navigation';
import { Activity, FileImage, TrendingUp, Clock, Users, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const analysisData = [
  { month: '1月', count: 45 },
  { month: '2月', count: 52 },
  { month: '3月', count: 61 },
  { month: '4月', count: 58 },
  { month: '5月', count: 73 },
  { month: '6月', count: 68 },
];

const confidenceData = [
  { month: '1月', confidence: 92.3 },
  { month: '2月', confidence: 93.1 },
  { month: '3月', confidence: 94.5 },
  { month: '4月', confidence: 93.8 },
  { month: '5月', confidence: 95.2 },
  { month: '6月', confidence: 94.9 },
];

// 今日待阅片数据
const pendingCases = [
  { id: 1, patientName: '张**', age: 56, type: '肾脏CT增强', urgency: 'high', time: '09:23' },
  { id: 2, patientName: '李**', age: 42, type: '结肠镜检查', urgency: 'normal', time: '10:15' },
  { id: 3, patientName: '王**', age: 68, type: '肾脏肿瘤复查', urgency: 'high', time: '11:02' },
  { id: 4, patientName: '赵**', age: 51, type: '结肠息肉筛查', urgency: 'normal', time: '14:30' },
];

// 科室在线动态
const departmentActivity = [
  { doctor: '陈医生', action: '完成了肾脏肿瘤病例分析', time: '5分钟前', dept: '泌尿外科' },
  { doctor: '李医生', action: '发起MDT会诊讨论', time: '12分钟前', dept: '消化内科' },
  { doctor: '王医生', action: '审阅了3例结肠息肉报告', time: '25分钟前', dept: '消化内科' },
  { doctor: '张医生', action: '上传了新病例影像', time: '1小时前', dept: '放射科' },
];

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2" style={{ color: '#074799' }}>工作站首页</h1>
          <p className="text-gray-600">欢迎回来，陈医生 - 泌尿外科</p>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 hover:shadow-lg transition-shadow" style={{ borderLeftColor: '#074799' }}>
            <CardHeader className="pb-3">
              <CardDescription>今日待阅片</CardDescription>
              <CardTitle className="text-3xl">4</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-orange-600">
                <AlertCircle className="w-4 h-4 mr-1" />
                <span>2例加急</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 hover:shadow-lg transition-shadow" style={{ borderLeftColor: '#0ea5e9' }}>
            <CardHeader className="pb-3">
              <CardDescription>本院本月分析</CardDescription>
              <CardTitle className="text-3xl">236</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>较上月 +18.2%</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 hover:shadow-lg transition-shadow" style={{ borderLeftColor: '#38bdf8' }}>
            <CardHeader className="pb-3">
              <CardDescription>科室在线医生</CardDescription>
              <CardTitle className="text-3xl">12</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-gray-600">
                <Users className="w-4 h-4 mr-1" />
                <span>泌尿外科 5人 | 消化内科 7人</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 hover:shadow-lg transition-shadow" style={{ borderLeftColor: '#7dd3fc' }}>
            <CardHeader className="pb-3">
              <CardDescription>待会诊病例</CardDescription>
              <CardTitle className="text-3xl">3</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm cursor-pointer hover:underline" style={{ color: '#074799' }} onClick={() => window.location.href = '/mdt'}>
                <FileImage className="w-4 h-4 mr-1" />
                <span>查看MDT会诊</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* 今日待阅片 */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>今日待阅片</CardTitle>
              <CardDescription>需要您审阅的医学影像</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingCases.map((case_) => (
                  <div
                    key={case_.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer hover:border-blue-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-2 h-2 rounded-full ${case_.urgency === 'high' ? 'bg-red-500' : 'bg-green-500'}`}></div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium">{case_.patientName}</span>
                          <span className="text-sm text-gray-500">{case_.age}岁</span>
                          {case_.urgency === 'high' && (
                            <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded-full">加急</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{case_.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 mb-1">送检时间</p>
                      <p className="text-sm">{case_.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                className="w-full mt-4 py-2 rounded-lg border-2 transition-all hover:shadow-md text-white"
                style={{ backgroundColor: '#074799', borderColor: '#074799' }}
                onClick={() => window.location.href = '/analysis'}
              >
                开始阅片
              </button>
            </CardContent>
          </Card>

          {/* 科室在线动态 */}
          <Card>
            <CardHeader>
              <CardTitle>科室在线动态</CardTitle>
              <CardDescription>实时协作信息</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentActivity.map((activity, index) => (
                  <div key={index} className="pb-3 border-b border-gray-100 last:border-0">
                    <div className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#074799' }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span style={{ color: '#074799' }}>{activity.doctor}</span>
                          <span className="text-gray-600"> {activity.action}</span>
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-500">{activity.time}</span>
                          <span className="text-xs px-2 py-0.5 bg-blue-50 rounded-full" style={{ color: '#074799' }}>
                            {activity.dept}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 图表区域 - 本院分析统计 */}
        <div className="mb-6">
          <h2 className="text-xl mb-4" style={{ color: '#074799' }}>本院分析统计</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>月度分析统计</CardTitle>
              <CardDescription>最近6个月的分析次数趋势</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analysisData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#074799" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>置信度趋势</CardTitle>
              <CardDescription>最近6个月的模型平均置信度变化</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={confidenceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" domain={[90, 96]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="confidence" stroke="#074799" strokeWidth={3} dot={{ fill: '#074799', r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}