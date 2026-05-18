import { Link } from 'react-router';
import { Clock, CheckCircle2, AlertTriangle, Plus, ArrowRight } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { dashboardPatients } from '../data/mockData';

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Today's completed procedures ready for claim submission</p>
          </div>
          <Button>
            <Plus className="w-5 h-5 mr-2" />
            Create Claim with AI
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Today's Procedures</div>
              <div className="text-3xl font-bold text-gray-900">3</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Claims Ready</div>
              <div className="text-3xl font-bold text-teal-600">1</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Needs Review</div>
              <div className="text-3xl font-bold text-amber-600">2</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm text-gray-600 mb-1">Avg. Time Saved</div>
              <div className="text-3xl font-bold text-blue-600">9.5m</div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Completed Procedures */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Completed Procedures</h2>

          <div className="space-y-4">
            {dashboardPatients.map((patient, i) => {
              let statusVariant: 'success' | 'warning' | 'info' = 'success';
              let icon = <CheckCircle2 className="w-5 h-5" />;

              if (patient.status === 'Needs billing review') {
                statusVariant = 'warning';
                icon = <AlertTriangle className="w-5 h-5" />;
              } else if (patient.status === 'Attachment likely needed') {
                statusVariant = 'info';
                icon = <Clock className="w-5 h-5" />;
              }

              return (
                <Card key={i} className="hover:shadow-md transition-shadow">
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="font-semibold text-teal-700">
                            {patient.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900 text-lg">{patient.name}</h3>
                            <Badge variant={statusVariant} className="flex items-center gap-1">
                              {icon}
                              {patient.status}
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-1">{patient.procedure}</p>
                          <p className="text-sm text-gray-500">Patient ID: {patient.id}</p>
                        </div>
                      </div>

                      <Link to={patient.demoLink}>
                        <Button variant="outline">
                          {patient.status === 'Ready for claim' ? 'Create Claim' : 'Review'}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="border-2 border-teal-200 hover:border-teal-300 transition-colors cursor-pointer">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Create New Claim</h3>
              <p className="text-sm text-gray-600">Start AI-assisted claim intake</p>
            </CardContent>
          </Card>

          <Link to="/claims">
            <Card className="border-2 border-blue-200 hover:border-blue-300 transition-colors cursor-pointer">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Track Claims</h3>
                <p className="text-sm text-gray-600">View submission status</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/settings">
            <Card className="border-2 border-purple-200 hover:border-purple-300 transition-colors cursor-pointer">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Settings</h3>
                <p className="text-sm text-gray-600">Practice & integration setup</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
