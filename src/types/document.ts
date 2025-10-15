export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'user';
  department: string;
  avatar?: string;
}

export interface Document {
  id: string;
  title: string;
  description?: string;
  content: string;
  status: 'draft' | 'processing' | 'verification' | 'approved' | 'published' | 'revision';
  version: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: User;
  assignedTo?: User;
  tags: string[];
  category: string;
  department: string;
  fileSize: number;
  fileType: string;
  retentionDate?: Date;
  isConfidential: boolean;
  approvalHistory: ApprovalRecord[];
  comments: Comment[];
  permissions: Permission[];
}

export interface ApprovalRecord {
  id: string;
  documentId: string;
  approver: User;
  status: 'pending' | 'approved' | 'rejected';
  comments?: string;
  timestamp: Date;
  level: number;
}

export interface Comment {
  id: string;
  documentId: string;
  author: User;
  content: string;
  timestamp: Date;
  mentions: User[];
  isResolved: boolean;
}

export interface Permission {
  id: string;
  userId: string;
  documentId: string;
  level: 'read' | 'write' | 'admin';
  grantedBy: string;
  grantedAt: Date;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
  isActive: boolean;
  department?: string;
}

export interface WorkflowStep {
  id: string;
  name: string;
  type: 'approval' | 'review' | 'notification';
  assignedTo: User[];
  requiredApprovals: number;
  order: number;
}

export interface AuditLog {
  id: string;
  action: string;
  documentId?: string;
  userId: string;
  timestamp: Date;
  details: Record<string, any>;
  ipAddress: string;
}

export interface Analytics {
  totalDocuments: number;
  documentsThisMonth: number;
  pendingApprovals: number;
  averageProcessingTime: number;
  documentsByStatus: Record<string, number>;
  documentsByDepartment: Record<string, number>;
  userActivity: Array<{
    user: User;
    documentsCreated: number;
    documentsApproved: number;
    lastActivity: Date;
  }>;
}