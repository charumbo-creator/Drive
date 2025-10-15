import { useState } from 'react';
import { 
  FileText, 
  BarChart3, 
  Users, 
  Settings, 
  Shield, 
  Clock, 
  FolderOpen,
  Workflow,
  Archive,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AuthUser } from '@/types/auth';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  currentUser?: AuthUser;
}

const navigationItems = [
  {
    id: 'dashboard',
    label: 'Painel Principal',
    icon: BarChart3,
    description: 'Visão geral e análises',
    requiredRoles: ['system_admin', 'admin', 'manager', 'user']
  },
  {
    id: 'documents',
    label: 'Documentos',
    icon: FileText,
    description: 'Gerir todos os documentos',
    requiredRoles: ['system_admin', 'admin', 'manager', 'user']
  },
  {
    id: 'workflows',
    label: 'Fluxos de Trabalho',
    icon: Workflow,
    description: 'Processos de aprovação',
    requiredRoles: ['system_admin', 'admin', 'manager']
  },
  {
    id: 'users',
    label: 'Utilizadores e Permissões',
    icon: Users,
    description: 'Gestão de utilizadores',
    requiredRoles: ['system_admin', 'admin']
  },
  {
    id: 'audit',
    label: 'Registo de Auditoria',
    icon: Shield,
    description: 'Logs de segurança',
    requiredRoles: ['system_admin', 'admin']
  },
  {
    id: 'retention',
    label: 'Políticas de Retenção',
    icon: Clock,
    description: 'Ciclo de vida dos documentos',
    requiredRoles: ['system_admin', 'admin']
  },
  {
    id: 'archive',
    label: 'Arquivo',
    icon: Archive,
    description: 'Documentos arquivados',
    requiredRoles: ['system_admin', 'admin', 'manager', 'user']
  },
  {
    id: 'settings',
    label: 'Configurações',
    icon: Settings,
    description: 'Configuração do sistema',
    requiredRoles: ['system_admin', 'admin']
  }
];

export default function Sidebar({ activeTab, onTabChange, currentUser }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Filter navigation items based on user role
  const availableItems = navigationItems.filter(item => 
    currentUser ? item.requiredRoles.includes(currentUser.role) : true
  );

  return (
    <div className={cn(
      "bg-white border-r border-gray-200 transition-all duration-300 flex flex-col",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Collapse Toggle */}
      <div className="p-4 border-b border-gray-200">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full justify-center"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {availableItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start h-auto p-3",
                isCollapsed && "justify-center px-2"
              )}
              onClick={() => onTabChange(item.id)}
            >
              <Icon className={cn("w-5 h-5", !isCollapsed && "mr-3")} />
              {!isCollapsed && (
                <div className="flex flex-col items-start">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </div>
              )}
            </Button>
          );
        })}
      </nav>

      {/* User Info and Quick Stats (when expanded) */}
      {!isCollapsed && currentUser && (
        <div className="p-4 border-t border-gray-200 space-y-3">
          <div className="text-sm font-medium text-gray-900">Utilizador Atual</div>
          <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-blue-600">
                {currentUser.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-900 truncate">
                {currentUser.name}
              </div>
              <div className="text-xs text-gray-600 truncate">
                {currentUser.department}
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-sm font-medium text-gray-900">Estatísticas Rápidas</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total de Documentos</span>
                <span className="font-medium">156</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Aprovações Pendentes</span>
                <span className="font-medium text-orange-600">8</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Este Mês</span>
                <span className="font-medium text-green-600">+23</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}