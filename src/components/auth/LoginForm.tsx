import { useState } from 'react';
import { 
  LogIn, 
  Eye, 
  EyeOff, 
  Shield, 
  AlertCircle,
  CheckCircle,
  Lock,
  AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { mockAuthUsers, mockSystemConfig } from '@/lib/authData';
import { LoginCredentials, AuthUser } from '@/types/auth';

interface LoginFormProps {
  onLogin: (user: AuthUser) => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginAttempts, setLoginAttempts] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Find user by email
    const user = mockAuthUsers.find(u => u.email === credentials.email);

    if (!user) {
      setError('Email não encontrado');
      setLoginAttempts(prev => prev + 1);
      setIsLoading(false);
      return;
    }

    // Check if account is locked
    if (user.isLocked) {
      setError('Conta bloqueada. Contacte o administrador.');
      setIsLoading(false);
      return;
    }

    // Check if account is active
    if (user.status !== 'active' && user.status !== 'pending') {
      setError('Conta inativa. Contacte o administrador.');
      setIsLoading(false);
      return;
    }

    // Simulate password check (in real app, this would be done server-side)
    const isValidPassword = credentials.password === 'password123'; // Mock password

    if (!isValidPassword) {
      setError('Palavra-passe incorreta');
      setLoginAttempts(prev => prev + 1);
      
      // Lock account after max attempts
      if (loginAttempts + 1 >= mockSystemConfig.maxLoginAttempts) {
        setError(`Conta bloqueada após ${mockSystemConfig.maxLoginAttempts} tentativas falhadas`);
      }
      
      setIsLoading(false);
      return;
    }

    // Successful login
    setIsLoading(false);
    onLogin({
      ...user,
      lastLogin: new Date(),
      loginAttempts: 0,
      isLocked: false
    });
  };

  const handleDemoLogin = (userEmail: string) => {
    const user = mockAuthUsers.find(u => u.email === userEmail);
    if (user) {
      onLogin({
        ...user,
        lastLogin: new Date(),
        loginAttempts: 0,
        isLocked: false
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Title */}
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Sistema de Gestão Documental</h1>
          <p className="text-gray-600 mt-2">Aceda à sua conta para continuar</p>
        </div>

        {/* Login Form */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Iniciar Sessão</CardTitle>
            <CardDescription>
              Introduza as suas credenciais para aceder ao sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu.email@empresa.com"
                  value={credentials.email}
                  onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="password">Palavra-passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Introduza a sua palavra-passe"
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {loginAttempts > 0 && loginAttempts < mockSystemConfig.maxLoginAttempts && (
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Tentativa {loginAttempts} de {mockSystemConfig.maxLoginAttempts}. 
                    {mockSystemConfig.maxLoginAttempts - loginAttempts} tentativas restantes.
                  </AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    A iniciar sessão...
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4 mr-2" />
                    Iniciar Sessão
                  </>
                )}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <Button variant="link" className="text-sm">
                Esqueceu-se da palavra-passe?
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Demo Accounts */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Contas de Demonstração</CardTitle>
            <CardDescription>
              Clique numa conta para fazer login automático (palavra-passe: password123)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockAuthUsers.filter(user => !user.isLocked).map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => handleDemoLogin(user.email)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-sm">{user.name}</div>
                      <div className="text-xs text-gray-600">{user.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant="outline" 
                      className={
                        user.role === 'system_admin' ? 'border-purple-200 text-purple-700' :
                        user.role === 'admin' ? 'border-blue-200 text-blue-700' :
                        user.role === 'manager' ? 'border-indigo-200 text-indigo-700' :
                        'border-gray-200 text-gray-700'
                      }
                    >
                      {user.role === 'system_admin' ? 'Sys Admin' :
                       user.role === 'admin' ? 'Admin' :
                       user.role === 'manager' ? 'Gestor' : 'Utilizador'}
                    </Badge>
                    {user.status === 'pending' && (
                      <Badge variant="outline" className="border-yellow-200 text-yellow-700">
                        Pendente
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Security Info */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900">Segurança do Sistema</p>
                <p className="text-blue-700 mt-1">
                  Este sistema utiliza autenticação segura e monitorização de atividade. 
                  Todas as ações são registadas para auditoria.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}