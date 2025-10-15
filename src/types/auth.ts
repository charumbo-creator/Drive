export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'system_admin' | 'admin' | 'manager' | 'user';
  department: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  permissions: Permission[];
  createdAt: Date;
  lastLogin?: Date;
  loginAttempts: number;
  isLocked: boolean;
  mustChangePassword: boolean;
}

export interface Permission {
  id: string;
  name: string;
  category: 'user_management' | 'system_management' | 'document_management' | 'workflow_management';
  description: string;
  level: 'read' | 'write' | 'admin';
}

export interface AuthSession {
  user: AuthUser;
  token: string;
  expiresAt: Date;
  permissions: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  role: AuthUser['role'];
  department: string;
  permissions: string[];
  temporaryPassword?: string;
}

export interface SystemConfig {
  passwordPolicy: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
    expirationDays: number;
  };
  sessionTimeout: number;
  maxLoginAttempts: number;
  lockoutDuration: number;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
  success: boolean;
  details?: Record<string, any>;
}