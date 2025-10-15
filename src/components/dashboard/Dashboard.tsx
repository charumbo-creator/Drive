import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  Users,
  Calendar,
  Activity
} from 'lucide-react';
import { mockAnalytics, mockDocuments } from '@/lib/mockData';

export default function Dashboard() {
  const analytics = mockAnalytics;
  const recentDocuments = mockDocuments.slice(0, 5);

  const statCards = [
    {
      title: 'Total Documents',
      value: analytics.totalDocuments,
      change: '+12%',
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      title: 'This Month',
      value: analytics.documentsThisMonth,
      change: '+23%',
      icon: Calendar,
      color: 'text-green-600'
    },
    {
      title: 'Pending Approvals',
      value: analytics.pendingApprovals,
      change: '-5%',
      icon: Clock,
      color: 'text-orange-600'
    },
    {
      title: 'Avg. Processing Time',
      value: `${analytics.averageProcessingTime} days`,
      change: '-8%',
      icon: Activity,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Here's what's happening with your documents today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span>
                  {' '}from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Document Status Overview */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Document Status Overview
            </CardTitle>
            <CardDescription>
              Current status distribution of all documents
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(analytics.documentsByStatus).map(([status, count]) => {
              const percentage = (count / analytics.totalDocuments) * 100;
              const statusColors = {
                draft: 'bg-gray-500',
                processing: 'bg-blue-500',
                verification: 'bg-yellow-500',
                approved: 'bg-green-500',
                published: 'bg-purple-500',
                revision: 'bg-red-500'
              };
              
              return (
                <div key={status} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium capitalize">{status}</span>
                    <span className="text-sm text-gray-600">{count} docs</span>
                  </div>
                  <Progress 
                    value={percentage} 
                    className="h-2"
                    style={{
                      '--progress-background': statusColors[status as keyof typeof statusColors]
                    } as React.CSSProperties}
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Department Activity */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Department Activity
            </CardTitle>
            <CardDescription>
              Document distribution by department
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(analytics.documentsByDepartment)
              .sort(([,a], [,b]) => b - a)
              .map(([dept, count]) => {
                const percentage = (count / analytics.totalDocuments) * 100;
                
                return (
                  <div key={dept} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium">{dept}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{count}</span>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </CardContent>
        </Card>
      </div>

      {/* Recent Documents */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-600" />
            Recent Documents
          </CardTitle>
          <CardDescription>
            Latest document activity and updates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentDocuments.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{doc.title}</h4>
                    <p className="text-sm text-gray-600">
                      Created by {doc.createdBy.name} • {doc.department}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge 
                    variant="secondary" 
                    className={`${
                      doc.status === 'approved' ? 'bg-green-100 text-green-800' :
                      doc.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      doc.status === 'verification' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {doc.status}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    v{doc.version}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}