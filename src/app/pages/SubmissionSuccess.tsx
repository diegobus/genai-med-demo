import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { CheckCircle2, Download, Send, Copy, Save, FileText, Clock } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { demoAPatient, demoAInsurance } from '../data/mockData';

export function SubmissionSuccess() {
  const { demo } = useParams();
  const [submitted, setSubmitted] = useState(false);
  const confirmationNumber = 'DD-2026-839104';
  const fileName = `ADA_Claim_${demoAPatient.name.replace(' ', '_')}_${demoAInsurance.payer_name.replace(' ', '_')}_2026-05-18.pdf`;

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DemoBanner />
        <Navigation />

        <div className="max-w-4xl mx-auto px-6 py-16">
          {/* Success State */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Claim Submitted Successfully</h1>
            <p className="text-lg text-gray-600 mb-6">
              Your claim has been sent to {demoAInsurance.payer_name}
            </p>
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 px-6 py-3 rounded-lg">
              <span className="text-sm font-medium text-green-700">Confirmation Number:</span>
              <span className="text-lg font-bold text-green-900">{confirmationNumber}</span>
              <button className="ml-2 text-green-700 hover:text-green-900">
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Submission Details */}
          <Card className="mb-6">
            <CardHeader className="bg-green-50 border-b-2 border-green-200">
              <h3 className="font-semibold text-gray-900">Submission Details</h3>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Patient</div>
                    <div className="font-semibold text-gray-900">{demoAPatient.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Payer</div>
                    <div className="font-semibold text-gray-900">{demoAInsurance.payer_name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Claim Amount</div>
                    <div className="font-semibold text-gray-900">$245.00</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Submission Method</div>
                    <div className="font-semibold text-gray-900">Clearinghouse API</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Submitted</div>
                    <div className="font-semibold text-gray-900">{new Date().toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Status</div>
                    <Badge variant="success">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Submitted
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Next Steps</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-blue-700">1</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Payer Processing</div>
                    <div className="text-sm text-gray-600">
                      {demoAInsurance.payer_name} typically processes claims within 5-10 business days
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-blue-700">2</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Track Adjudication</div>
                    <div className="text-sm text-gray-600">
                      Monitor claim status in the Claims Tracking Dashboard
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-blue-700">3</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Receive Payment</div>
                    <div className="text-sm text-gray-600">
                      EOB and payment will be sent according to your provider agreement
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex items-center justify-center gap-4">
            <Link to="/claims">
              <Button variant="outline" size="lg">
                <Clock className="w-5 h-5 mr-2" />
                Track This Claim
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg">
                Return to Dashboard
              </Button>
            </Link>
          </div>

          {/* Time Saved Summary */}
          <div className="mt-12 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Time Saved on This Claim</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-4xl font-bold text-teal-600 mb-1">87%</div>
                <div className="text-sm text-gray-600">Fewer Manual Fields</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-1">11.2m</div>
                <div className="text-sm text-gray-600">Time Saved</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-1">68s</div>
                <div className="text-sm text-gray-600">Total Time Spent</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      <Navigation />

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ADA Claim PDF Generated</h1>
          <p className="text-gray-600">
            Review the generated PDF and submit to insurer
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* PDF Preview */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="bg-blue-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">PDF Preview</h3>
                    <p className="text-sm text-gray-600 mt-1">{fileName}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {/* Simulated PDF Preview */}
                <div className="bg-gray-100 aspect-[8.5/11] flex items-center justify-center border-t">
                  <div className="text-center">
                    <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <div className="text-sm text-gray-600 mb-2">ADA Dental Claim Form PDF</div>
                    <div className="text-xs text-gray-500">Ready for submission</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Submission Panel */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Submission Information</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">File Name</div>
                  <div className="text-xs font-mono bg-gray-100 p-2 rounded break-all">{fileName}</div>
                </div>

                <div>
                  <div className="text-sm text-gray-500 mb-1">Payer</div>
                  <div className="font-semibold text-gray-900">{demoAInsurance.payer_name}</div>
                </div>

                <div>
                  <div className="text-sm text-gray-500 mb-1">Submission Method</div>
                  <div className="font-medium text-gray-900">Clearinghouse / Payer API</div>
                </div>

                <div>
                  <div className="text-sm text-gray-500 mb-1">Attachments</div>
                  <Badge variant="success">None Required</Badge>
                </div>

                <div>
                  <div className="text-sm text-gray-500 mb-1">Claim Amount</div>
                  <div className="text-2xl font-bold text-gray-900">$245.00</div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <Button className="w-full" size="lg" onClick={handleSubmit}>
                <Send className="w-5 h-5 mr-2" />
                Submit to Insurer
              </Button>

              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>

              <Button variant="outline" className="w-full">
                <Copy className="w-4 h-4 mr-2" />
                Copy Claim Summary
              </Button>

              <Button variant="outline" className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Save to Patient Record
              </Button>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <strong>Ready to submit.</strong> All validation checks passed and provider attestation complete.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
