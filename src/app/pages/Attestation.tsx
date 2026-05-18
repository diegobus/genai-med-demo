import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router';
import { Shield, CheckCircle2, AlertTriangle, FileCheck } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { demoAPatient, demoAInsurance } from '../data/mockData';

export function Attestation() {
  const { demo } = useParams();
  const navigate = useNavigate();
  const [checkboxes, setCheckboxes] = useState({
    procedures: false,
    information: false,
    responsibility: false
  });
  const [signature, setSignature] = useState('');

  const allChecked = checkboxes.procedures && checkboxes.information && checkboxes.responsibility;
  const canSubmit = allChecked && signature.trim().length > 0;

  const handleCheckbox = (key: keyof typeof checkboxes) => {
    setCheckboxes(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAttest = () => {
    if (canSubmit) {
      navigate(`/submission-success/${demo}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      <Navigation />

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Provider Attestation Required</h1>
          <p className="text-gray-600">
            Final step before claim submission
          </p>
        </div>

        {/* Claim Summary */}
        <Card className="mb-6">
          <CardHeader className="bg-blue-50">
            <h3 className="font-semibold text-gray-900">Claim Summary</h3>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-gray-500 mb-1">Patient</div>
                <div className="font-semibold text-gray-900">{demoAPatient.name}</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Payer</div>
                <div className="font-semibold text-gray-900">{demoAInsurance.payer_name}</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Total Amount</div>
                <div className="font-semibold text-gray-900">$245.00</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <Card className="mb-6 border-2 border-amber-300">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Important Notice</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Before submission, please confirm that the services listed were completed or are in progress as documented,
                  and that claim information has been reviewed. ClaimPilot assists with claim preparation but does not replace
                  provider responsibility for final submission accuracy.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attestation Form */}
        <Card className="mb-6">
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Attestation Statements</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="flex items-center h-6">
                <input
                  type="checkbox"
                  checked={checkboxes.procedures}
                  onChange={() => handleCheckbox('procedures')}
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-teal-500 cursor-pointer"
                />
              </div>
              <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                I confirm the listed procedures are accurate and were completed or are in progress as documented.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="flex items-center h-6">
                <input
                  type="checkbox"
                  checked={checkboxes.information}
                  onChange={() => handleCheckbox('information')}
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-teal-500 cursor-pointer"
                />
              </div>
              <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                I confirm that patient/subscriber and payer information has been reviewed and is accurate to the best of my knowledge.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="flex items-center h-6">
                <input
                  type="checkbox"
                  checked={checkboxes.responsibility}
                  onChange={() => handleCheckbox('responsibility')}
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-teal-500 cursor-pointer"
                />
              </div>
              <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                I understand ClaimPilot assists with claim preparation but does not replace my responsibility for final submission
                accuracy and compliance.
              </span>
            </label>
          </CardContent>
        </Card>

        {/* Signature */}
        <Card className="mb-8">
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Provider Signature</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type your full name to sign
                </label>
                <input
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Dr. Amanda Lee, DDS"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-colors"
                />
              </div>

              {signature && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="text-sm text-blue-800 mb-2">Digital Signature Preview:</div>
                  <div className="font-serif text-2xl text-blue-900 italic">{signature}</div>
                  <div className="text-xs text-blue-600 mt-2">
                    Date: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Link to={`/claim-review/${demo}`}>
            <Button variant="ghost">
              ← Back to Review
            </Button>
          </Link>

          <Button
            size="lg"
            disabled={!canSubmit}
            onClick={handleAttest}
            className="min-w-[240px]"
          >
            {canSubmit ? (
              <>
                <FileCheck className="w-5 h-5 mr-2" />
                Attest & Generate PDF
              </>
            ) : (
              <>
                <Shield className="w-5 h-5 mr-2" />
                Complete All Steps
              </>
            )}
          </Button>
        </div>

        {!allChecked && (
          <div className="mt-4 text-center">
            <p className="text-sm text-amber-700 flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Please review and accept all attestation statements
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
