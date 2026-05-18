import { useState } from 'react';
import { Link } from 'react-router';
import { Bot, User, CheckCircle2, AlertTriangle, ChevronRight, Database, Calendar, FileText, DollarSign, Building2, UserCog } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { demoBPatient, demoBSubscriber, demoBInsurancePrimary, demoBProcedure } from '../data/mockData';

type Message = {
  role: 'ai' | 'user';
  content: string;
  isButton?: boolean;
};

type ExtractedField = {
  label: string;
  value: string;
  source: string;
  sourceType: 'dentist' | 'patient' | 'eligibility' | 'provider' | 'fee' | 'confirmed' | 'needs-review';
  confidence?: 'high' | 'medium' | 'low';
};

const conversationFlow = [
  {
    role: 'ai' as const,
    content: "I found Ethan's chart and insurance record. I need a few quick confirmations before drafting the claim."
  },
  {
    role: 'ai' as const,
    content: 'Which primary tooth was extracted?'
  },
  {
    role: 'user' as const,
    content: 'Tooth K',
    isButton: true
  },
  {
    role: 'ai' as const,
    content: 'Was this treatment related to an accident?'
  },
  {
    role: 'user' as const,
    content: 'No',
    isButton: true
  },
  {
    role: 'ai' as const,
    content: 'I detected secondary dental coverage on file. Coordination of benefits may require an EOB from the primary payer. Should I escalate COB details to your office manager?'
  },
  {
    role: 'user' as const,
    content: 'Escalate to office manager',
    isButton: true
  }
];

export function ClaimIntakeDemoB() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'user',
      content: 'I extracted a baby tooth for Ethan Chen after failed restoration. Please create the claim.'
    }
  ]);
  const [currentStep, setCurrentStep] = useState(0);
  const [extractedFields, setExtractedFields] = useState<ExtractedField[]>([
    { label: 'Patient', value: demoBPatient.name, source: 'From schedule', sourceType: 'patient' },
    { label: 'Patient Age', value: '9 years', source: 'From patient record', sourceType: 'patient' },
    { label: 'Subscriber', value: demoBSubscriber.name, source: 'From patient record', sourceType: 'patient' },
    { label: 'Relationship', value: 'Child', source: 'From patient record', sourceType: 'patient' },
    { label: 'Primary Payer', value: demoBInsurancePrimary.payer_name, source: 'From eligibility', sourceType: 'eligibility' }
  ]);
  const [showEscalation, setShowEscalation] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleNext = () => {
    if (currentStep < conversationFlow.length) {
      const newMessage = conversationFlow[currentStep];
      setMessages([...messages, newMessage]);

      // Add extracted fields based on conversation progress
      if (currentStep === 2) {
        setExtractedFields(prev => [
          ...prev,
          { label: 'Tooth', value: demoBProcedure.tooth_number_or_letter, source: 'From dentist chat', sourceType: 'dentist' },
          { label: 'Procedure Code', value: demoBProcedure.cdt_code, source: 'AI suggested', sourceType: 'dentist', confidence: 'high' },
          { label: 'Fee', value: `$${demoBProcedure.fee}`, source: 'From practice fee schedule', sourceType: 'fee' }
        ]);
      } else if (currentStep === 4) {
        setExtractedFields(prev => [
          ...prev,
          { label: 'Accident Related', value: 'No', source: 'Confirmed', sourceType: 'confirmed' }
        ]);
      } else if (currentStep === 6) {
        setExtractedFields(prev => [
          ...prev,
          { label: 'Secondary Coverage', value: 'Guardian Dental', source: 'From eligibility', sourceType: 'eligibility', confidence: 'high' },
          { label: 'COB Status', value: 'Needs office manager review', source: 'Escalated', sourceType: 'needs-review' }
        ]);
        setShowEscalation(true);
        setIsComplete(true);
      }

      setCurrentStep(currentStep + 1);
    }
  };

  const getSourceColor = (sourceType: string) => {
    const colors = {
      dentist: 'bg-teal-100 text-teal-800',
      patient: 'bg-blue-100 text-blue-800',
      eligibility: 'bg-purple-100 text-purple-800',
      provider: 'bg-indigo-100 text-indigo-800',
      fee: 'bg-green-100 text-green-800',
      confirmed: 'bg-emerald-100 text-emerald-800',
      'needs-review': 'bg-amber-100 text-amber-800'
    };
    return colors[sourceType as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getSourceIcon = (sourceType: string) => {
    const icons = {
      dentist: User,
      patient: Database,
      eligibility: Building2,
      provider: FileText,
      fee: DollarSign,
      confirmed: CheckCircle2,
      'needs-review': AlertTriangle
    };
    const Icon = icons[sourceType as keyof typeof icons] || Database;
    return <Icon className="w-3 h-3" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">AI Claim Intake</h1>
            <p className="text-gray-600">Demo B: Dependent Child + Secondary Coverage</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="warning">Complex Claim</Badge>
            {isComplete && (
              <Link to="/office-manager-review">
                <Button variant="secondary">
                  View Escalation
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Escalation Banner */}
        {showEscalation && (
          <div className="mb-6 bg-amber-50 border-2 border-amber-300 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0">
                <UserCog className="w-6 h-6 text-amber-800" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-amber-900">Billing Escalation Created</h3>
                  <Badge variant="warning">Action Required</Badge>
                </div>
                <p className="text-sm text-amber-800 mb-3">
                  This claim requires office manager review for coordination of benefits. Secondary payer detected and EOB may be required.
                </p>
                <Link to="/office-manager-review">
                  <Button variant="outline" size="sm">
                    <UserCog className="w-4 h-4 mr-2" />
                    Go to Office Manager View
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Patient Context */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Patient Context</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Patient</div>
                  <div className="font-semibold text-gray-900">{demoBPatient.name}</div>
                  <div className="text-sm text-gray-600">DOB: {demoBPatient.date_of_birth}</div>
                  <div className="text-sm text-gray-600">Age: 9 years old</div>
                  <div className="text-sm text-gray-600">ID: {demoBPatient.patient_id}</div>
                </div>

                <div className="border-t pt-3">
                  <div className="text-sm font-medium text-gray-500 mb-1">Subscriber (Parent)</div>
                  <div className="font-semibold text-gray-900">{demoBSubscriber.name}</div>
                  <div className="text-sm text-gray-600">Relationship: Parent</div>
                </div>

                <div className="border-t pt-3">
                  <div className="text-sm font-medium text-gray-500 mb-1">Primary Insurance</div>
                  <div className="font-semibold text-gray-900">{demoBInsurancePrimary.payer_name}</div>
                  <div className="text-sm text-gray-600">Plan: {demoBInsurancePrimary.plan_name}</div>
                  <div className="text-sm text-gray-600">Status: <Badge variant="success" className="ml-1">{demoBInsurancePrimary.coverage_status}</Badge></div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    <div className="text-xs font-semibold text-amber-900">Secondary Coverage Detected</div>
                  </div>
                  <div className="text-xs text-amber-800">Guardian Dental (secondary)</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Today's Appointment</div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {demoBProcedure.procedure_date}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center: Conversation */}
          <div className="lg:col-span-1">
            <Card className="h-full flex flex-col">
              <CardHeader>
                <h3 className="font-semibold text-gray-900">AI Conversation</h3>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="flex-1 space-y-4 mb-4 max-h-[600px] overflow-y-auto">
                  {messages.map((message, i) => (
                    <div key={i} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                      {message.role === 'ai' && (
                        <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Bot className="w-5 h-5 text-teal-700" />
                        </div>
                      )}
                      <div className={`max-w-[80%] ${message.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'} rounded-lg px-4 py-2.5`}>
                        <p className="text-sm">{message.content}</p>
                      </div>
                      {message.role === 'user' && (
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-5 h-5 text-blue-700" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {!isComplete && currentStep < conversationFlow.length && (
                  <div className="border-t pt-4">
                    <Button onClick={handleNext} className="w-full" variant={currentStep === 6 ? 'secondary' : 'primary'}>
                      {conversationFlow[currentStep].isButton ? conversationFlow[currentStep].content : 'Continue'}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}

                {isComplete && (
                  <div className="border-t pt-4">
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-3">
                      <div className="flex items-center gap-2 text-amber-800">
                        <UserCog className="w-5 h-5" />
                        <span className="font-medium">Escalated to office manager</span>
                      </div>
                    </div>
                    <Link to="/office-manager-review">
                      <Button variant="secondary" className="w-full">
                        View Office Manager Queue
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right: Live Claim Draft */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Live Claim Draft</h3>
                  <Badge variant="primary">{extractedFields.length} fields</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 max-h-[600px] overflow-y-auto">
                {extractedFields.map((field, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-3 space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="text-xs font-medium text-gray-500 mb-1">{field.label}</div>
                        <div className="font-semibold text-gray-900">{field.value}</div>
                      </div>
                      {field.sourceType === 'needs-review' && (
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                      )}
                    </div>
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getSourceColor(field.sourceType)}`}>
                      {getSourceIcon(field.sourceType)}
                      {field.source}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
