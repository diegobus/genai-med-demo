import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CheckCircle2, Clock, AlertTriangle, DollarSign, TrendingUp } from 'lucide-react';

const claimsData = [
  {
    patient: 'Maria Gonzalez',
    payer: 'Delta Dental',
    dateSubmitted: '2026-05-18',
    amount: 245,
    status: 'Submitted',
    confirmationNumber: 'DD-2026-839104',
    issues: null
  },
  {
    patient: 'Robert Johnson',
    payer: 'Cigna Dental',
    dateSubmitted: '2026-05-15',
    amount: 1420,
    status: 'Accepted by payer',
    confirmationNumber: 'CG-2026-771892',
    issues: null
  },
  {
    patient: 'Sarah Williams',
    payer: 'MetLife',
    dateSubmitted: '2026-05-12',
    amount: 890,
    status: 'Needs attachment',
    confirmationNumber: 'ML-2026-556431',
    issues: 'X-ray required'
  },
  {
    patient: 'Michael Chen',
    payer: 'Delta Dental',
    dateSubmitted: '2026-05-10',
    amount: 325,
    status: 'Paid',
    confirmationNumber: 'DD-2026-823014',
    issues: null
  },
  {
    patient: 'Jennifer Martinez',
    payer: 'Aetna',
    dateSubmitted: '2026-05-08',
    amount: 185,
    status: 'Rejected: missing subscriber ID',
    confirmationNumber: 'AE-2026-991234',
    issues: 'Subscriber ID missing'
  },
  {
    patient: 'David Lee',
    payer: 'Guardian',
    dateSubmitted: '2026-05-05',
    amount: 2100,
    status: 'Paid',
    confirmationNumber: 'GU-2026-445678',
    issues: null
  }
];

export function ClaimsTracking() {
  const getStatusBadge = (status: string) => {
    if (status.includes('Paid')) {
      return <Badge variant="success"><DollarSign className="w-3 h-3 mr-1" />Paid</Badge>;
    }
    if (status.includes('Accepted')) {
      return <Badge variant="info"><CheckCircle2 className="w-3 h-3 mr-1" />Accepted</Badge>;
    }
    if (status.includes('Submitted')) {
      return <Badge variant="primary"><Clock className="w-3 h-3 mr-1" />Submitted</Badge>;
    }
    if (status.includes('Needs')) {
      return <Badge variant="warning"><AlertTriangle className="w-3 h-3 mr-1" />Needs Action</Badge>;
    }
    if (status.includes('Rejected')) {
      return <Badge variant="error"><AlertTriangle className="w-3 h-3 mr-1" />Rejected</Badge>;
    }
    return <Badge variant="neutral">{status}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Claims Tracking Dashboard</h1>
          <p className="text-gray-600">Monitor claim submission status and adjudication</p>
        </div>

        {/* Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-gray-600">Avg. Time Saved</div>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">9.5 min</div>
              <div className="text-xs text-green-600 mt-1">per claim</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-gray-600">Manual Fields Reduced</div>
                <TrendingUp className="w-5 h-5 text-teal-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">87%</div>
              <div className="text-xs text-teal-600 mt-1">auto-filled</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-gray-600">Fewer Errors</div>
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">42%</div>
              <div className="text-xs text-blue-600 mt-1">reduction</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-gray-600">Annual Savings</div>
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">$18.4k</div>
              <div className="text-xs text-purple-600 mt-1">estimated</div>
            </CardContent>
          </Card>
        </div>

        {/* Claims Table */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Recent Claims</h3>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Patient
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date Submitted
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Issues
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Confirmation #
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {claimsData.map((claim, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{claim.patient}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {claim.payer}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {new Date(claim.dateSubmitted).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        ${claim.amount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(claim.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {claim.issues ? (
                          <span className="text-red-600">{claim.issues}</span>
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-gray-500">
                        {claim.confirmationNumber}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
