import { useState } from 'react';
import { 
  Shield, 
  Users, 
  Settings, 
  Activity, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Download,
  Filter,
  Calendar,
  User,
  Lock
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockAuditLogs, mockAuthUsers, mockSystemConfig } from '@/lib/authData';
import { AuditLog, SystemConfig } from '@/types/auth';

export default function SystemAdminDashboard() {
  const [auditLogs] = useState<AuditLog[]>(mockAuditLogs);
  const [systemConfig] = useState<SystemConfig>(mockSystemConfig);
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('today');

  const users = mockAuthUsers;
  
  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.resource.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    
    let matchesDate = true;
    if (dateFilter === 'today') {
      const today = new Date();
      matchesDate = log.timestamp.toDateString() === today.toDateString();
    } else if (dateFilter === 'week') {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      matchesDate = log.timestamp >= weekAgo;
    }
    
    return matchesSearch && matchesAction && matchesDate;
  });

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'LOGIN':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'LOGIN_FAILED':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'CREATE_USER':
        return <Users className="w-4 h-4 text-blue-600" />;
      case 'DELETE_USER':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'PERMISSION_CHANGE':
        return <Shield className="w-4 h-4 text-purple-600" />;
      default:
        return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };

  const getActionColor = (action: string, success: boolean) => {
    if (!success) return 'bg-red-100 text-red-800';
    
    switch (action) {
      case 'LOGIN':
        return 'bg-green-100 text-green-800';
      case 'CREATE_USER':
        return 'bg-blue-100 text-blue-800';
      case 'DELETE_USER':
        return 'bg-red-100 text-red-800';
      case 'PERMISSION_CHANGE':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  const adminFunctions = [
    {
      title: 'Gestão de Utilizadores',
      description: 'Criar, editar e gerir contas de utilizador',
      icon: Users,
      actions: ['Criar contas', 'Atribuir permissões', 'Redefinir palavras-passe', 'Desativar contas'],
      color: 'text-blue-600'
    },
    {
      title: 'Gestão do Sistema',
      description: 'Configurar e monitorizar o sistema',
      icon: Settings,
      actions: ['Configurar fluxos', 'Definir parâmetros CCR', 'Gerar relatórios', 'Auditar logs'],
      color: 'text-purple-600'
    },
    {
      title: 'Segurança e Auditoria',
      description: 'Monitorizar segurança e conformidade',
      icon: Shield,
      actions: ['Logs de auditoria', 'Políticas de segurança', 'Controlo de acesso', 'Relatórios de conformidade'],
      color: 'text-green-600'
    }
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Painel do Administrador do Sistema</h1>
        <p className="text-gray-600 mt-2">
          Gestão completa do sistema, utilizadores e segurança
        </p>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Utilizadores
            </CardTitle>
            <Users className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{users.length}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2</span> novos esta semana
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Utilizadores Ativos
            </CardTitle>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {users.filter(u => u.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Online nas últimas 24h
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Alertas de Segurança
            </CardTitle>
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {auditLogs.filter(log => !log.success).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Tentativas falhadas hoje
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Contas Bloqueadas
            </CardTitle>
            <Lock className="w-5 h-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {users.filter(u => u.isLocked).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Requerem atenção
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Admin Functions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {adminFunctions.map((func, index) => {
          const Icon = func.icon;
          return (
            <Card key={index} className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className={`w-5 h-5 ${func.color}`} />
                  {func.title}
                </CardTitle>
                <CardDescription>{func.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {func.actions.map((action, actionIndex) => (
                    <div key={actionIndex} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {action}
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4" variant="outline">
                  Aceder
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* System Configuration */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-gray-600" />
            Configuração do Sistema
          </CardTitle>
          <CardDescription>
            Políticas de segurança e configurações atuais
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Política de Palavras-passe</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Comprimento mínimo:</span>
                  <span className="font-medium">{systemConfig.passwordPolicy.minLength} caracteres</span>
                </div>
                <div className="flex justify-between">
                  <span>Maiúsculas obrigatórias:</span>
                  <span className="font-medium">{systemConfig.passwordPolicy.requireUppercase ? 'Sim' : 'Não'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Números obrigatórios:</span>
                  <span className="font-medium">{systemConfig.passwordPolicy.requireNumbers ? 'Sim' : 'Não'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Caracteres especiais:</span>
                  <span className="font-medium">{systemConfig.passwordPolicy.requireSpecialChars ? 'Sim' : 'Não'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Expiração:</span>
                  <span className="font-medium">{systemConfig.passwordPolicy.expirationDays} dias</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Configurações de Segurança</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Timeout de sessão:</span>
                  <span className="font-medium">{systemConfig.sessionTimeout} minutos</span>
                </div>
                <div className="flex justify-between">
                  <span>Máx. tentativas de login:</span>
                  <span className="font-medium">{systemConfig.maxLoginAttempts}</span>
                </div>
                <div className="flex justify-between">
                  <span>Duração do bloqueio:</span>
                  <span className="font-medium">{systemConfig.lockoutDuration} minutos</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Logs */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-gray-600" />
            Logs de Auditoria
          </CardTitle>
          <CardDescription>
            Monitorização de atividade e eventos de segurança
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Pesquisar logs por ação ou recurso..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filtrar por ação" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Ações</SelectItem>
                <SelectItem value="LOGIN">Login</SelectItem>
                <SelectItem value="LOGIN_FAILED">Login Falhado</SelectItem>
                <SelectItem value="CREATE_USER">Criar Utilizador</SelectItem>
                <SelectItem value="DELETE_USER">Eliminar Utilizador</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Hoje</SelectItem>
                <SelectItem value="week">Esta Semana</SelectItem>
                <SelectItem value="month">Este Mês</SelectItem>
                <SelectItem value="all">Todos</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
          </div>

          {/* Logs Table */}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ação</TableHead>
                <TableHead>Utilizador</TableHead>
                <TableHead>Recurso</TableHead>
                <TableHead>Data/Hora</TableHead>
                <TableHead>IP</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Detalhes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => {
                const user = users.find(u => u.id === log.userId);
                return (
                  <TableRow key={log.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getActionIcon(log.action)}
                        <Badge className={getActionColor(log.action, log.success)}>
                          {log.action.replace('_', ' ')}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      {user ? (
                        <div className="flex items-center gap-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback className="text-xs">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{user.name}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-500">Utilizador desconhecido</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{log.resource}</span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatDate(log.timestamp)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-mono">{log.ipAddress}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={log.success ? "default" : "destructive"}>
                        {log.success ? 'Sucesso' : 'Falha'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}