import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Activity, LogIn } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function LoginPage() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState({ username: '', contactType: 'email', contact: '', password: '', confirmPassword: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // 模拟登录
    navigate('/dashboard');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // 模拟注册
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
      <div className="w-full max-w-md px-6">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Activity className="w-16 h-16" style={{ color: '#074799' }} />
          </div>
          <h1 className="text-3xl tracking-wide mb-2" style={{ color: '#074799' }}>影领腹地</h1>
          <p className="text-gray-600">医学影像AI智能分析平台</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">登录</TabsTrigger>
              <TabsTrigger value="register">注册</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-username">用户名</Label>
                  <Input
                    id="login-username"
                    type="text"
                    placeholder="请输入用户名"
                    value={loginData.username}
                    onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">密码</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="请输入密码"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    className="h-11"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-11 mt-6 text-white"
                  style={{ backgroundColor: '#074799' }}
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  登录
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="register-username">用户名</Label>
                  <Input
                    id="register-username"
                    type="text"
                    placeholder="请输入用户名"
                    value={registerData.username}
                    onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-contact-type">联系方式类型</Label>
                  <select
                    id="register-contact-type"
                    value={registerData.contactType}
                    onChange={(e) => setRegisterData({ ...registerData, contactType: e.target.value })}
                    className="w-full h-11 px-3 rounded-md border border-gray-300 bg-white text-gray-900"
                  >
                    <option value="email">邮箱</option>
                    <option value="phone">电话号码</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-contact">
                    {registerData.contactType === 'email' ? '邮箱' : '电话号码'}
                  </Label>
                  <Input
                    id="register-contact"
                    type={registerData.contactType === 'email' ? 'email' : 'tel'}
                    placeholder={registerData.contactType === 'email' ? '请输入邮箱' : '请输入电话号码'}
                    value={registerData.contact}
                    onChange={(e) => setRegisterData({ ...registerData, contact: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-password">密码</Label>
                  <Input
                    id="register-password"
                    type="password"
                    placeholder="请输入密码"
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-confirm">确认密码</Label>
                  <Input
                    id="register-confirm"
                    type="password"
                    placeholder="请再次输入密码"
                    value={registerData.confirmPassword}
                    onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                    className="h-11"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-11 mt-6 text-white"
                  style={{ backgroundColor: '#074799' }}
                >
                  注册账户
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          © 2026 影领腹地 - AI医学影像分析平台
        </p>
      </div>
    </div>
  );
}