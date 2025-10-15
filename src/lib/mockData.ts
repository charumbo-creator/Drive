import { User, Document, ApprovalRecord, Comment, AuditLog, Analytics } from '@/types/document';

// Mock data for demonstration
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@company.com',
    role: 'admin',
    department: 'IT',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'manager',
    department: 'HR',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah'
  },
  {
    id: '3',
    name: 'Mike Chen',
    email: 'mike.chen@company.com',
    role: 'user',
    department: 'Finance',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike'
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@company.com',
    role: 'manager',
    department: 'Legal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emily'
  }
];

export const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Employee Handbook 2024',
    description: 'Updated employee handbook with new policies',
    content: 'This document contains all company policies...',
    status: 'approved',
    version: 2,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
    createdBy: mockUsers[1],
    assignedTo: mockUsers[0],
    tags: ['policy', 'hr', 'handbook'],
    category: 'Policy',
    department: 'HR',
    fileSize: 2048000,
    fileType: 'PDF',
    retentionDate: new Date('2027-01-15'),
    isConfidential: false,
    approvalHistory: [],
    comments: [],
    permissions: []
  },
  {
    id: '2',
    title: 'Q4 Financial Report',
    description: 'Quarterly financial analysis and projections',
    content: 'Financial data and analysis for Q4...',
    status: 'verification',
    version: 1,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
    createdBy: mockUsers[2],
    assignedTo: mockUsers[3],
    tags: ['finance', 'quarterly', 'report'],
    category: 'Financial',
    department: 'Finance',
    fileSize: 1024000,
    fileType: 'Excel',
    retentionDate: new Date('2031-01-10'),
    isConfidential: true,
    approvalHistory: [],
    comments: [],
    permissions: []
  },
  {
    id: '3',
    title: 'Data Privacy Policy',
    description: 'GDPR compliance documentation',
    content: 'Data privacy and protection guidelines...',
    status: 'processing',
    version: 1,
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-16'),
    createdBy: mockUsers[3],
    tags: ['privacy', 'gdpr', 'legal'],
    category: 'Legal',
    department: 'Legal',
    fileSize: 512000,
    fileType: 'Word',
    isConfidential: true,
    approvalHistory: [],
    comments: [],
    permissions: []
  }
];

export const mockAnalytics: Analytics = {
  totalDocuments: 156,
  documentsThisMonth: 23,
  pendingApprovals: 8,
  averageProcessingTime: 4.2,
  documentsByStatus: {
    draft: 12,
    processing: 8,
    verification: 5,
    approved: 98,
    published: 31,
    revision: 2
  },
  documentsByDepartment: {
    HR: 45,
    Finance: 38,
    Legal: 29,
    IT: 25,
    Operations: 19
  },
  userActivity: [
    {
      user: mockUsers[0],
      documentsCreated: 15,
      documentsApproved: 42,
      lastActivity: new Date('2024-01-20')
    },
    {
      user: mockUsers[1],
      documentsCreated: 28,
      documentsApproved: 18,
      lastActivity: new Date('2024-01-19')
    }
  ]
};

// Utility functions
export const getStatusColor = (status: Document['status']) => {
  const colors = {
    draft: 'bg-gray-100 text-gray-800',
    processing: 'bg-blue-100 text-blue-800',
    verification: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    published: 'bg-purple-100 text-purple-800',
    revision: 'bg-red-100 text-red-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};