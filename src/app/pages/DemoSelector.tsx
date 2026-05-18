import { Link } from 'react-router';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { DemoBanner } from '../components/DemoBanner';

export function DemoSelector() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />

      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose a Demo Scenario
          </h1>
          <p className="text-lg text-gray-600">
            Experience ClaimPilot Dental with two realistic claim workflows
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Demo A: Clean Claim */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                      Demo A
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Routine Restoration — Clean Claim
                  </h2>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <p className="text-sm text-gray-600 font-medium">Scenario Details:</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5" />
                    <span>Adult patient with Delta Dental PPO</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5" />
                    <span>No secondary coverage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5" />
                    <span>One completed restoration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5" />
                    <span>No attachments required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5" />
                    <span>Straightforward submission path</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm text-green-800">
                  <strong>Perfect for:</strong> Seeing the core ClaimPilot workflow at its fastest
                </p>
              </div>

              <Link to="/claim-intake/demo-a" className="block">
                <Button className="w-full" size="lg">
                  Run Clean Claim Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Demo B: Complex Claim */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                    <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">
                      Demo B
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Dependent Child + Secondary Coverage
                  </h2>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <p className="text-sm text-gray-600 font-medium">Scenario Details:</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-1.5" />
                    <span>Child patient, parent is subscriber</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-1.5" />
                    <span>Secondary dental insurance detected</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-1.5" />
                    <span>EOB coordination may be required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-1.5" />
                    <span>Office manager review needed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-1.5" />
                    <span>Demonstrates escalation workflow</span>
                  </li>
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-sm text-amber-800">
                  <strong>Perfect for:</strong> Understanding how ClaimPilot handles coordination of benefits
                </p>
              </div>

              <Link to="/claim-intake/demo-b" className="block">
                <Button variant="secondary" className="w-full" size="lg">
                  Run Complex Claim Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Link to="/dashboard">
            <Button variant="ghost">
              Or go to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
