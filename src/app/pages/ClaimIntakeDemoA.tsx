import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Bot, User, CheckCircle2, AlertCircle, ChevronRight, Database, Calendar, FileText, DollarSign, Building2 } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { demoAPatient, demoAInsurance, demoAProcedure } from '../data/mockData';

type Message = {
  role: 'ai' | 'user';
  content: string;
  isButton?: boolean;
};

type ExtractedField = {
  label: string;
  value: string;
  source: string;
  sourceType: 'dentist' | 'patient' | 'eligibility' | 'provider' | 'fee' | 'confirmed';
  confidence?: 'high' | 'medium' | 'low';
};

const conversationFlow = [
  {
    role: 'ai' as const,
    content: "Got it. I found Maria's Delta Dental coverage and today's appointment. I mapped this to a posterior resin-based composite, two surfaces. Please confirm: was this a completed service rather than preauthorization?"
  },
  {
    role: 'user' as const,
    content: 'Completed service',
    isButton: true
  },
  {
    role: 'ai' as const,
    content: 'Thanks. Any other dental or medical coverage?'
  },
  {
    role: 'user' as const,
    content: 'No other coverage',
    isButton: true
  },
  {
    role: 'ai' as const,
    content: 'Last check: no accident or occupational injury related to this treatment?'
  },
  {
    role: 'user' as const,
    content: 'No',
    isButton: true
  },
  {
    role: 'ai' as const,
    content: 'Great. I have enough to generate a claim draft.'
  }
];

export function ClaimIntakeDemoA() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'user',
      content: 'I finished a two-surface composite restoration on tooth 14 for Maria Gonzalez. Occlusal and distal surfaces. Standard fee.'
    }
  ]);
  const [currentStep, setCurrentStep] = useState(0);
  const [extractedFields, setExtractedFields] = useState<ExtractedField[]>([
    { label: 'Patient', value: demoAPatient.name, source: 'From schedule', sourceType: 'patient' },
    { label: 'Payer', value: demoAInsurance.payer_name, source: 'From eligibility', sourceType: 'eligibility' }
  ]);
  const [isComplete, setIsComplete] = useState(false);

  const handleNext = () => {
    if (currentStep < conversationFlow.length) {
      const newMessage = conversationFlow[currentStep];
      setMessages([...messages, newMessage]);

      // Add extracted fields based on conversation progress
      if (currentStep === 0) {
        setExtractedFields(prev => [
          ...prev,
          { label: 'Claim Type', value: 'Statement of Actual Services', source: 'Confirmed', sourceType: 'confirmed' },
          { label: 'Procedure Date', value: demoAProcedure.procedure_date, source: 'From appointment', sourceType: 'patient' },
          { label: 'Tooth', value: demoAProcedure.tooth_number_or_letter, source: 'From dentist chat', sourceType: 'dentist' },
          { label: 'Surface', value: demoAProcedure.tooth_surface, source: 'From dentist chat', sourceType: 'dentist' }
        ]);
      } else if (currentStep === 2) {
        setExtractedFields(prev => [
          ...prev,
          { label: 'Procedure Code', value: demoAProcedure.cdt_code, source: 'AI suggested, needs confirmation', sourceType: 'dentist', confidence: 'medium' },
          { label: 'Fee', value: `$${demoAProcedure.fee}`, source: 'From practice fee schedule', sourceType: 'fee' }
        ]);
      } else if (currentStep === 4) {
        setExtractedFields(prev => [
          ...prev,
          { label: 'Other Coverage', value: 'None', source: 'Confirmed', sourceType: 'confirmed' },
          { label: 'Place of Service', value: '11 - Office', source: 'From practice profile', sourceType: 'provider' }
        ]);
      } else if (currentStep === 6) {
        setExtractedFields(prev => [
          ...prev,
          { label: 'Accident Related', value: 'No', source: 'Confirmed', sourceType: 'confirmed' },
          { label: 'Provider NPI', value: '1234567890', source: 'From provider profile', sourceType: 'provider' }
        ]);
      }

      if (currentStep === conversationFlow.length - 1) {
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
      confirmed: 'bg-emerald-100 text-emerald-800'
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
      confirmed: CheckCircle2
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
            <p className="text-gray-600">Demo A: Routine Restoration</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="info">Clean Claim Path</Badge>
            {isComplete && (
              <Link to="/claim-review/demo-a">
                <Button>
                  Review Claim Draft
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            )}
          </div>
        </div>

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
                  <div className="font-semibold text-gray-900">{demoAPatient.name}</div>
                  <div className="text-sm text-gray-600">DOB: {demoAPatient.date_of_birth}</div>
                  <div className="text-sm text-gray-600">ID: {demoAPatient.patient_id}</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Insurance</div>
                  <div className="font-semibold text-gray-900">{demoAInsurance.payer_name}</div>
                  <div className="text-sm text-gray-600">Plan: {demoAInsurance.plan_name}</div>
                  <div className="text-sm text-gray-600">Status: <Badge variant="success" className="ml-1">{demoAInsurance.coverage_status}</Badge></div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Today's Appointment</div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {demoAProcedure.procedure_date}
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
                    <Button onClick={handleNext} className="w-full">
                      {conversationFlow[currentStep].isButton ? conversationFlow[currentStep].content : 'Continue'}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}

                {isComplete && (
                  <div className="border-t pt-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                      <div className="flex items-center gap-2 text-green-800">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="font-medium">Claim draft ready for review</span>
                      </div>
                    </div>
                    <Link to="/claim-review/demo-a">
                      <Button className="w-full">
                        Review Claim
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
                      {field.confidence === 'medium' && (
                        <AlertCircle className="w-4 h-4 text-amber-500" />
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
