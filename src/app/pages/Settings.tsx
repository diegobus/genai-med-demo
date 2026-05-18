import { useState } from 'react';
import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown, Database, Shield, FileText, Building2, Zap, BarChart3, Workflow, CheckCircle2 } from 'lucide-react';

export function Settings() {
  const [activeTab, setActiveTab] = useState<'practice' | 'infrastructure'>('practice');

  const infrastructureSections = [
    {
      id: 'pms',
      title: 'Practice Management Integration',
      icon: Database,
      color: 'blue',
      items: [
        'Patient demographics',
        'Appointment data',
        'Treatment notes',
        'Provider profiles',
        'Fee schedules',
        'Charting data'
      ],
      description: 'Connect to your PMS to auto-populate patient, provider, and procedure data'
    },
    {
      id: 'insurance',
      title: 'Insurance / Eligibility',
      icon: Building2,
      color: 'purple',
      items: [
        'Payer database',
        'Subscriber ID lookup',
        'Group number verification',
        'Coverage status checks',
        'Coordination of benefits detection'
      ],
      description: 'Real-time eligibility verification and payer database integration'
    },
    {
      id: 'coding',
      title: 'Clinical Coding Engine',
      icon: FileText,
      color: 'teal',
      items: [
        'Natural-language procedure extraction',
        'CDT code suggestion',
        'Tooth and surface parsing',
        'Diagnosis code support',
        'Confidence scoring'
      ],
      description: 'AI-powered procedure coding from natural language input'
    },
    {
      id: 'rules',
      title: 'Payer Rules Engine',
      icon: Zap,
      color: 'amber',
      items: [
        'Required fields by payer',
        'Attachment requirements',
        'Preauthorization rules',
        'Coordination-of-benefits logic',
        'Payer ID lookup'
      ],
      description: 'Payer-specific validation rules and submission requirements'
    },
    {
      id: 'documents',
      title: 'Document Generation',
      icon: FileText,
      color: 'green',
      items: [
        'ADA Dental Claim Form PDF generation',
        'Payer-specific PDF templates',
        'Submission packet generation',
        'Attachment bundling'
      ],
      description: 'Generate compliant claim forms and submission packets'
    },
    {
      id: 'submission',
      title: 'Submission Layer',
      icon: Workflow,
      color: 'indigo',
      items: [
        'Clearinghouse integration',
        'Payer portal automation',
        'Payer API support',
        'Confirmation number capture'
      ],
      description: 'Submit claims electronically via clearinghouse or payer APIs'
    },
    {
      id: 'compliance',
      title: 'Compliance and Trust',
      icon: Shield,
      color: 'red',
      items: [
        'HIPAA-aware architecture',
        'Encryption at rest and in transit',
        'Role-based access control',
        'Audit logs',
        'Human-in-the-loop attestation',
        'PHI handling controls',
        'Field-level traceability'
      ],
      description: 'Security, privacy, and compliance controls'
    },
    {
      id: 'analytics',
      title: 'Analytics',
      icon: BarChart3,
      color: 'cyan',
      items: [
        'Time saved per claim',
        'Claim rejection rate',
        'Manual edits tracking',
        'AI confidence metrics',
        'Payer-specific denial trends'
      ],
      description: 'Performance metrics and insights dashboard'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings & Infrastructure</h1>
          <p className="text-gray-600">Practice configuration and technical architecture overview</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('practice')}
            className={`px-6 py-3 font-medium transition-colors border-b-2 ${
              activeTab === 'practice'
                ? 'text-teal-700 border-teal-600'
                : 'text-gray-600 border-transparent hover:text-gray-900'
            }`}
          >
            Practice Settings
          </button>
          <button
            onClick={() => setActiveTab('infrastructure')}
            className={`px-6 py-3 font-medium transition-colors border-b-2 ${
              activeTab === 'infrastructure'
                ? 'text-teal-700 border-teal-600'
                : 'text-gray-600 border-transparent hover:text-gray-900'
            }`}
          >
            Technical Architecture
          </button>
        </div>

        {activeTab === 'practice' ? (
          <div className="space-y-6">
            {/* Practice Info */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Practice Information</h3>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Practice Name
                    </label>
                    <input
                      type="text"
                      value="Lee Dental Practice PC"
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tax ID (TIN)
                    </label>
                    <input
                      type="text"
                      value="98-7654321"
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      NPI
                    </label>
                    <input
                      type="text"
                      value="1234567890"
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Provider
                    </label>
                    <input
                      type="text"
                      value="Dr. Amanda Lee, DDS"
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Integrations */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Connected Integrations</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Database className="w-5 h-5 text-green-700" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Practice Management System</div>
                      <div className="text-sm text-gray-600">Connected to Dentrix</div>
                    </div>
                  </div>
                  <Badge variant="success">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-green-700" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Insurance Eligibility</div>
                      <div className="text-sm text-gray-600">Connected to Change Healthcare</div>
                    </div>
                  </div>
                  <Badge variant="success">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Workflow className="w-5 h-5 text-green-700" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Claims Clearinghouse</div>
                      <div className="text-sm text-gray-600">Connected to Availity</div>
                    </div>
                  </div>
                  <Badge variant="success">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Data Flow Diagram */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">How the Data Flows</h3>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Database className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="text-sm font-medium text-gray-900">PMS</div>
                      <div className="text-xs text-gray-500">Patient & Provider Data</div>
                    </div>
                    <div className="text-gray-400">→</div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Zap className="w-8 h-8 text-teal-600" />
                      </div>
                      <div className="text-sm font-medium text-gray-900">ClaimPilot AI</div>
                      <div className="text-xs text-gray-500">Extraction & Validation</div>
                    </div>
                    <div className="text-gray-400">→</div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Building2 className="w-8 h-8 text-purple-600" />
                      </div>
                      <div className="text-sm font-medium text-gray-900">Eligibility</div>
                      <div className="text-xs text-gray-500">Insurance Verification</div>
                    </div>
                    <div className="text-gray-400">→</div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <FileText className="w-8 h-8 text-green-600" />
                      </div>
                      <div className="text-sm font-medium text-gray-900">ADA PDF</div>
                      <div className="text-xs text-gray-500">Generated Form</div>
                    </div>
                    <div className="text-gray-400">→</div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Workflow className="w-8 h-8 text-indigo-600" />
                      </div>
                      <div className="text-sm font-medium text-gray-900">Submission</div>
                      <div className="text-xs text-gray-500">Clearinghouse</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">Technical Architecture Overview</h3>
              <p className="text-sm text-blue-800">
                This section outlines the infrastructure components required to bring ClaimPilot Dental to market.
                Each component represents a key integration point or service layer.
              </p>
            </div>

            <Accordion.Root type="multiple" className="space-y-3">
              {infrastructureSections.map((section) => {
                const Icon = section.icon;
                const bgColor = `bg-${section.color}-50`;
                const borderColor = `border-${section.color}-200`;
                const iconColor = `text-${section.color}-600`;

                return (
                  <Accordion.Item key={section.id} value={section.id}>
                    <Card className="overflow-hidden">
                      <Accordion.Header>
                        <Accordion.Trigger className="w-full">
                          <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center`}>
                                  <Icon className={`w-5 h-5 ${iconColor}`} />
                                </div>
                                <div className="text-left">
                                  <h3 className="font-semibold text-gray-900">{section.title}</h3>
                                  <p className="text-sm text-gray-600">{section.description}</p>
                                </div>
                              </div>
                              <ChevronDown className="w-5 h-5 text-gray-400 transition-transform group-data-[state=open]:rotate-180" />
                            </div>
                          </CardHeader>
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content>
                        <CardContent className="border-t">
                          <h4 className="font-medium text-gray-900 mb-3">Components:</h4>
                          <ul className="space-y-2">
                            {section.items.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Accordion.Content>
                    </Card>
                  </Accordion.Item>
                );
              })}
            </Accordion.Root>
          </div>
        )}
      </div>
    </div>
  );
}
