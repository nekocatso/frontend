import { Navigation } from './Navigation';
import { Users, Calendar, FileText, MessageSquare, UserPlus, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

// MDT待会诊病例数据
const mdtCases = [
  {
    id: 1,
    patientName: '张**',
    age: 56,
    gender: '男',
    diagnosis: '右肾上极占位性病变',
    applicant: '陈医生',
    department: '泌尿外科',
    status: 'pending',
    createTime: '2026-03-06 09:30',
    participants: ['泌尿外科', '影像科', '病理科'],
    description: '患者右肾上极发现3.2cm占位，增强CT示不均匀强化，需多学科讨论手术方案',
  },
  {
    id: 2,
    patientName: '李**',
    age: 42,
    gender: '女',
    diagnosis: '结肠多发息肉',
    applicant: '李医生',
    department: '消化内科',
    status: 'ongoing',
    createTime: '2026-03-05 14:20',
    participants: ['消化内科', '普外科', '病理科'],
    description: '结肠镜检查发现多发息肉，最大直径1.8cm，部分呈广基生长，需讨论治疗策略',
  },
  {
    id: 3,
    patientName: '王**',
    age: 68,
    gender: '男',
    diagnosis: '双肾囊性占位',
    applicant: '张医生',
    department: '泌尿外科',
    status: 'pending',
    createTime: '2026-03-04 16:45',
    participants: ['泌尿外科', '影像科', '肾内科'],
    description: '双肾多发囊性病变，最大直径4.5cm，部分囊壁增厚，需明确性质及治疗方案',
  },
];

export function MDTPage() {
  const getStatusBadge = (status: string) => {
    if (status === 'pending') {
      return <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded-full">待讨论</span>;
    } else if (status === 'ongoing') {
      return <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">讨论中</span>;
    }
    return <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">已完成</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2" style={{ color: '#074799' }}>MDT会诊中心</h1>
            <p className="text-gray-600">多学科团队协作诊疗平台</p>
          </div>
          <Button 
            className="text-white h-10"
            style={{ backgroundColor: '#074799' }}
          >
            <UserPlus className="w-4 h-4 mr-2" />
            发起新会诊
          </Button>
        </div>

        {/* 统计概览 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4" style={{ borderLeftColor: '#074799' }}>
            <CardHeader className="pb-3">
              <CardDescription>待讨论病例</CardDescription>
              <CardTitle className="text-3xl">2</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">需要安排会诊时间</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-400">
            <CardHeader className="pb-3">
              <CardDescription>讨论中病例</CardDescription>
              <CardTitle className="text-3xl">1</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">正在多学科讨论</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-400">
            <CardHeader className="pb-3">
              <CardDescription>本月完成</CardDescription>
              <CardTitle className="text-3xl">28</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">已完成会诊讨论</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-400">
            <CardHeader className="pb-3">
              <CardDescription>参与科室</CardDescription>
              <CardTitle className="text-3xl">8</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">跨学科协作</p>
            </CardContent>
          </Card>
        </div>

        {/* 会诊病例列表 */}
        <div className="mb-6">
          <h2 className="text-xl mb-4" style={{ color: '#074799' }}>会诊病例列表</h2>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {mdtCases.map((case_) => (
            <Card key={case_.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <CardTitle className="text-xl">
                        {case_.patientName} · {case_.age}岁 · {case_.gender}
                      </CardTitle>
                      {getStatusBadge(case_.status)}
                    </div>
                    <CardDescription className="text-base" style={{ color: '#074799' }}>
                      {case_.diagnosis}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* 病例描述 */}
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700">{case_.description}</p>
                  </div>

                  {/* 会诊信息 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3">
                      <FileText className="w-5 h-5 mt-0.5 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">申请医生</p>
                        <p className="text-sm">
                          <span style={{ color: '#074799' }}>{case_.applicant}</span>
                          <span className="text-gray-500"> · {case_.department}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Clock className="w-5 h-5 mt-0.5 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">创建时间</p>
                        <p className="text-sm text-gray-700">{case_.createTime}</p>
                      </div>
                    </div>
                  </div>

                  {/* 参与科室 */}
                  <div className="flex items-start space-x-3">
                    <Users className="w-5 h-5 mt-0.5 text-gray-400" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-2">参与科室</p>
                      <div className="flex flex-wrap gap-2">
                        {case_.participants.map((dept, index) => (
                          <span 
                            key={index}
                            className="px-3 py-1 text-sm bg-blue-50 rounded-full"
                            style={{ color: '#074799' }}
                          >
                            {dept}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex items-center justify-end space-x-3 pt-4 border-t">
                    <Button variant="outline" className="h-9">
                      <FileText className="w-4 h-4 mr-2" />
                      查看病历
                    </Button>
                    <Button 
                      className="h-9 text-white"
                      style={{ backgroundColor: '#074799' }}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      {case_.status === 'ongoing' ? '继续讨论' : '发起多学科讨论'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 会诊流程说明 */}
        <Card className="mt-8 border-2" style={{ borderColor: '#074799' }}>
          <CardHeader>
            <CardTitle>MDT会诊流程</CardTitle>
            <CardDescription>多学科协作诊疗标准流程</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white" style={{ backgroundColor: '#074799' }}>
                  <span className="text-xl">1</span>
                </div>
                <h4 className="mb-2" style={{ color: '#074799' }}>发起申请</h4>
                <p className="text-sm text-gray-600">主管医生填写病例信息并选择参与科室</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white" style={{ backgroundColor: '#074799' }}>
                  <span className="text-xl">2</span>
                </div>
                <h4 className="mb-2" style={{ color: '#074799' }}>组织讨论</h4>
                <p className="text-sm text-gray-600">各科室专家在线查看病历并发表意见</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white" style={{ backgroundColor: '#074799' }}>
                  <span className="text-xl">3</span>
                </div>
                <h4 className="mb-2" style={{ color: '#074799' }}>形成方案</h4>
                <p className="text-sm text-gray-600">多学科讨论达成一致诊疗方案</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white" style={{ backgroundColor: '#074799' }}>
                  <span className="text-xl">4</span>
                </div>
                <h4 className="mb-2" style={{ color: '#074799' }}>实施追踪</h4>
                <p className="text-sm text-gray-600">执行诊疗方案并跟踪治疗效果</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}