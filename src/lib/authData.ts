import { AuthUser, Permission, SystemConfig, AuditLog } from '@/types/auth';

// System permissions
export const systemPermissions: Permission[] = [
  // User Management
  {
    id: 'create_users',
    name: 'Create Users',
    category: 'user_management',
    description: 'Create new user accounts',
    level: 'write'
  },
  {
    id: 'edit_users',
    name: 'Edit Users',
    category: 'user_management',
    description: 'Modify user information and settings',
    level: 'write'
  },
  {
    id: 'delete_users',
    name: 'Delete Users',
    category: 'user_management',
    description: 'Delete user accounts',
    level: 'admin'
  },
  {
    id: 'assign_permissions',
    name: 'Assign Permissions',
    category: 'user_management',
    description: 'Assign and modify user permissions',
    level: 'admin'
  },
  {
    id: 'reset_passwords',
    name: 'Reset Passwords',
    category: 'user_management',
    description: 'Reset user passwords',
    level: 'write'
  },
  {
    id: 'deactivate_accounts',
    name: 'Deactivate Accounts',
    category: 'user_management',
    description: 'Activate/deactivate user accounts',
    level: 'write'
  },
  
  // System Management
  {
    id: 'configure_workflows',
    name: 'Configure Workflows',
    category: 'system_management',
    description: 'Configure system workflows and processes',
    level: 'admin'
  },
  {
    id: 'define_ccr_parameters',
    name: 'Define CCR Parameters',
    category: 'system_management',
    description: 'Define system parameters and configurations',
    level: 'admin'
  },
  {
    id: 'generate_reports',
    name: 'Generate Reports',
    category: 'system_management',
    description: 'Generate system and audit reports',
    level: 'read'
  },
  {
    id: 'audit_logs',
    name: 'Audit Logs',
    category: 'system_management',
    description: 'View and manage audit logs',
    level: 'read'
  },
  
  // Document Management
  {
    id: 'manage_documents',
    name: 'Manage Documents',
    category: 'document_management',
    description: 'Full document management access',
    level: 'admin'
  },
  {
    id: 'approve_documents',
    name: 'Approve Documents',
    category: 'document_management',
    description: 'Approve documents in workflows',
    level: 'write'
  },
  
  // Workflow Management
  {
    id: 'manage_workflows',
    name: 'Manage Workflows',
    category: 'workflow_management',
    description: 'Create and modify workflows',
    level: 'admin'
  }
];

// Mock authenticated users with enhanced permissions
export const mockAuthUsers: AuthUser[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao.silva@empresa.com',
    role: 'system_admin',
    department: 'TI',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=joao',
    status: 'active',
    permissions: systemPermissions, // System admin has all permissions
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date('2024-01-20T09:30:00'),
    loginAttempts: 0,
    isLocked: false,
    mustChangePassword: false
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria.santos@empresa.com',
    role: 'admin',
    department: 'RH',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
    status: 'active',
    permissions: systemPermissions.filter(p => 
      p.category === 'user_management' || 
      (p.category === 'system_management' && p.level !== 'admin')
    ),
    createdAt: new Date('2024-01-05'),
    lastLogin: new Date('2024-01-19T14:15:00'),
    loginAttempts: 0,
    isLocked: false,
    mustChangePassword: false
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    email: 'carlos.oliveira@empresa.com',
    role: 'manager',
    department: 'Financeiro',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
    status: 'active',
    permissions: systemPermissions.filter(p => 
      p.category === 'document_management' || 
      (p.category === 'workflow_management' && p.level === 'read')
    ),
    createdAt: new Date('2024-01-08'),
    lastLogin: new Date('2024-01-18T11:45:00'),
    loginAttempts: 0,
    isLocked: false,
    mustChangePassword: false
  },
  {
    id: '4',
    name: 'Ana Costa',
    email: 'ana.costa@empresa.com',
    role: 'user',
    department: 'Jurídico',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ana',
    status: 'pending',
    permissions: systemPermissions.filter(p => p.level === 'read'),
    createdAt: new Date('2024-01-15'),
    loginAttempts: 0,
    isLocked: false,
    mustChangePassword: true
  },
  {
    id: '5',
    name: 'Pedro Ferreira',
    email: 'pedro.ferreira@empresa.com',
    role: 'user',
    department: 'Operações',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pedro',
    status: 'suspended',
    permissions: [],
    createdAt: new Date('2024-01-10'),
    lastLogin: new Date('2024-01-12T16:20:00'),
    loginAttempts: 5,
    isLocked: true,
    mustChangePassword: false
  }
];

export const mockSystemConfig: SystemConfig = {
  passwordPolicy: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    expirationDays: 90
  },
  sessionTimeout: 30, // minutes
  maxLoginAttempts: 5,
  lockoutDuration: 15 // minutes
};

export const mockAuditLogs: AuditLog[] = [
  {
    id: '1',
    userId: '1',
    action: 'LOGIN',
    resource: 'Authentication',
    timestamp: new Date('2024-01-20T09:30:00'),
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    success: true
  },
  {
    id: '2',
    userId: '2',
    action: 'CREATE_USER',
    resource: 'User Management',
    timestamp: new Date('2024-01-19T15:45:00'),
    ipAddress: '192.168.1.101',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    success: true,
    details: { createdUserId: '4', role: 'user' }
  },
  {
    id: '3',
    userId: '5',
    action: 'LOGIN_FAILED',
    resource: 'Authentication',
    timestamp: new Date('2024-01-12T16:25:00'),
    ipAddress: '192.168.1.105',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    success: false,
    details: { reason: 'Invalid password', attempt: 5 }
  }
];

// Utility functions
export const getRoleDisplayName = (role: AuthUser['role']): string => {
  const roleNames = {
    system_admin: 'Administrador do Sistema',
    admin: 'Administrador',
    manager: 'Gestor',
    user: 'Utilizador'
  };
  return roleNames[role] || role;
};

export const getStatusDisplayName = (status: AuthUser['status']): string => {
  const statusNames = {
    active: 'Ativo',
    inactive: 'Inativo',
    pending: 'Pendente',
    suspended: 'Suspenso'
  };
  return statusNames[status] || status;
};

export const getPermissionsByRole = (role: AuthUser['role']): Permission[] => {
  switch (role) {
    case 'system_admin':
      return systemPermissions;
    case 'admin':
      return systemPermissions.filter(p => 
        p.category === 'user_management' || 
        (p.category === 'system_management' && p.level !== 'admin')
      );
    case 'manager':
      return systemPermissions.filter(p => 
        p.category === 'document_management' || 
        (p.category === 'workflow_management' && p.level !== 'admin')
      );
    case 'user':
      return systemPermissions.filter(p => p.level === 'read');
    default:
      return [];
  }
};