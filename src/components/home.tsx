import { useState } from 'react';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import Dashboard from './dashboard/Dashboard';
import DocumentManagement from './documents/DocumentManagement';
import WorkflowManagement from './workflows/WorkflowManagement';
import UserManagement from './users/UserManagement';
import SystemAdminDashboard from './admin/SystemAdminDashboard';
import LoginForm from './auth/LoginForm';
import { AuthUser } from '@/types/auth';

// Placeholder components for remaining sections
const AuditTrail = () => (
  <div className="p-6 bg-gray-50 min-h-screen">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Registo de Auditoria</h1>
    <p className="text-gray-600">Ver logs de segurança e histórico de acesso a documentos.</p>
  </div>
);

const RetentionPolicies = () => (
  <div className="p-6 bg-gray-50 min-h-screen">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Políticas de Retenção</h1>
    <p className="text-gray-600">Configurar políticas de retenção e eliminação de documentos conforme RGPD.</p>
  </div>
);

const Archive = () => (
  <div className="p-6 bg-gray-50 min-h-screen">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Arquivo</h1>
    <p className="text-gray-600">Aceder a documentos arquivados e históricos.</p>
  </div>
);

const Settings = () => (
  <div className="p-6 bg-gray-50 min-h-screen">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Configurações do Sistema</h1>
    <p className="text-gray-600">Configurar definições do sistema e integrações.</p>
  </div>
);

function Home() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // If not logged in, show login form
  if (!currentUser) {
    return <LoginForm onLogin={setCurrentUser} />;
  }

  const renderContent = () => {
    // System admin gets special dashboard
    if (currentUser.role === 'system_admin' && activeTab === 'dashboard') {
      return <SystemAdminDashboard />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'documents':
        return <DocumentManagement />;
      case 'workflows':
        return <WorkflowManagement />;
      case 'users':
        // Only admins and system admins can access user management
        if (currentUser.role === 'admin' || currentUser.role === 'system_admin') {
          return <UserManagement />;
        } else {
          return (
            <div className="p-6 bg-gray-50 min-h-screen">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Acesso Negado</h1>
              <p className="text-gray-600">Não tem permissões para aceder a esta secção.</p>
            </div>
          );
        }
      case 'audit':
        return <AuditTrail />;
      case 'retention':
        return <RetentionPolicies />;
      case 'archive':
        return <Archive />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Header 
        onSearch={setSearchQuery} 
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      
      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          currentUser={currentUser}
        />
        
        {/* Content */}
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default Home;