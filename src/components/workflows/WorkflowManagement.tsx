import { useState } from 'react';
import { 
  Plus, 
  Play, 
  Pause, 
  Settings, 
  Users, 
  Clock, 
  CheckCircle,
  AlertCircle,
  MoreHorizontal,
  Edit,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Progress } from '@/components/ui/progress';
import { mockUsers } from '@/lib/mockData';
import { Workflow, WorkflowStep } from '@/types/document';

const mockWorkflows: Workflow[] = [
  {
    id: '1',
    name: 'Standard Document Approval',
    description: 'Default approval process for general documents',
    isActive: true,
    department: 'All',
    steps: [
      {
        id: '1',
        name: 'Initial Review',
        type: 'review',
        assignedTo: [mockUsers[1]],
        requiredApprovals: 1,
        order: 1
      },
      {
        id: '2',
        name: 'Manager Approval',
        type: 'approval',
        assignedTo: [mockUsers[0]],
        requiredApprovals: 1,
        order: 2
      },
      {
        id: '3',
        name: 'Final Notification',
        type: 'notification',
        assignedTo: [mockUsers[2]],
        requiredApprovals: 0,
        order: 3
      }
    ]
  },
  {
    id: '2',
    name: 'Financial Document Review',
    description: 'Multi-level approval for financial documents',
    isActive: true,
    department: 'Finance',
    steps: [
      {
        id: '4',
        name: 'Finance Team Review',
        type: 'review',
        assignedTo: [mockUsers[2]],
        requiredApprovals: 1,
        order: 1
      },
      {
        id: '5',
        name: 'CFO Approval',
        type: 'approval',
        assignedTo: [mockUsers[0]],
        requiredApprovals: 1,
        order: 2
      }
    ]
  },
  {
    id: '3',
    name: 'Legal Document Process',
    description: 'Specialized workflow for legal documents',
    isActive: false,
    department: 'Legal',
    steps: [
      {
        id: '6',
        name: 'Legal Review',
        type: 'review',
        assignedTo: [mockUsers[3]],
        requiredApprovals: 1,
        order: 1
      }
    ]
  }
];

export default function WorkflowManagement() {
  const [workflows] = useState<Workflow[]>(mockWorkflows);

  const getStepIcon = (type: WorkflowStep['type']) => {
    switch (type) {
      case 'approval':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'review':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'notification':
        return <Clock className="w-4 h-4 text-blue-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Workflow Management</h1>
          <p className="text-gray-600 mt-2">
            Configure and manage automated approval workflows
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Create Workflow
        </Button>
      </div>

      {/* Workflow Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Workflows
            </CardTitle>
            <Settings className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{workflows.length}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Active Workflows
            </CardTitle>
            <Play className="w-5 h-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {workflows.filter(w => w.isActive).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently running
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Pending Tasks
            </CardTitle>
            <Clock className="w-5 h-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">12</div>
            <p className="text-xs text-muted-foreground">
              Awaiting approval
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Avg. Completion Time
            </CardTitle>
            <CheckCircle className="w-5 h-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">3.2 days</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">-15%</span> improvement
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Workflows Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Workflows</CardTitle>
          <CardDescription>
            Manage your document approval workflows and processes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Workflow</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Steps</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Users</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workflows.map((workflow) => (
                <TableRow key={workflow.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div>
                      <div className="font-medium text-gray-900">{workflow.name}</div>
                      <div className="text-sm text-gray-600">{workflow.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{workflow.department}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{workflow.steps.length} steps</span>
                      <div className="flex gap-1">
                        {workflow.steps.slice(0, 3).map((step) => (
                          <div key={step.id} className="flex items-center">
                            {getStepIcon(step.type)}
                          </div>
                        ))}
                        {workflow.steps.length > 3 && (
                          <span className="text-xs text-gray-500">+{workflow.steps.length - 3}</span>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={workflow.isActive ? "default" : "secondary"}
                      className={workflow.isActive ? "bg-green-100 text-green-800" : ""}
                    >
                      {workflow.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex -space-x-2">
                      {workflow.steps.flatMap(step => step.assignedTo).slice(0, 3).map((user, index) => (
                        <Avatar key={`${user.id}-${index}`} className="w-6 h-6 border-2 border-white">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback className="text-xs">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {workflow.steps.flatMap(step => step.assignedTo).length > 3 && (
                        <div className="w-6 h-6 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                          <span className="text-xs text-gray-600">
                            +{workflow.steps.flatMap(step => step.assignedTo).length - 3}
                          </span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Workflow
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          {workflow.isActive ? (
                            <>
                              <Pause className="w-4 h-4 mr-2" />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Activate
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Workflow Steps Detail */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Workflow Steps Overview</CardTitle>
          <CardDescription>
            Detailed view of workflow steps and their configurations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {workflows.filter(w => w.isActive).map((workflow) => (
              <div key={workflow.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-900">{workflow.name}</h3>
                  <Badge variant="outline">{workflow.department}</Badge>
                </div>
                <div className="flex items-center gap-4">
                  {workflow.steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          {getStepIcon(step.type)}
                        </div>
                        <div className="text-xs text-center mt-2 max-w-20">
                          <div className="font-medium">{step.name}</div>
                          <div className="text-gray-500">{step.type}</div>
                        </div>
                      </div>
                      {index < workflow.steps.length - 1 && (
                        <div className="w-8 h-0.5 bg-gray-300 mx-2"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}