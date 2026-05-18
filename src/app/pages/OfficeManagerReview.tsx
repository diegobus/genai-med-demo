import { useState } from 'react';
import { Link } from 'react-router';
import { UserCog, AlertTriangle, CheckCircle2, ChevronRight, Upload, FileText } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { demoBPatient, demoBSubscriber } from '../data/mockData';

export function OfficeManagerReview() {
  const [eobUploaded, setEobUploaded] = useState(false);
  const [secondaryPayerAdded, setSecondaryPayerAdded] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleAddEOB = () => {
    setEobUploaded(true);
    if (secondaryPayerAdded) {
      setIsComplete(true);
    }
  };

  const handleAddSecondaryPayer = () => {
    setSecondaryPayerAdded(true);
    if (eobUploaded) {
      setIsComplete(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <UserCog className="w-6 h-6 text-blue-700" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Billing Review Queue</h1>
              <p className="text-gray-600">Office Manager Dashboard</p>
            </div>
          </div>
        </div>

        {/* Status Banner */}
        {isComplete && (
          <div className="mb-6 bg-green-50 border-2 border-green-300 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-700" />
              <div>
                <h3 className="font-semibold text-green-900">COB Information Complete</h3>
                <p className="text-sm text-green-800">
                  This claim is ready for provider attestation and submission
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Main Review Card */}
        <Card className="mb-6">
          <CardHeader className="bg-amber-50 border-b-2 border-amber-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-700" />
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{demoBPatient.name}</h2>
                  <p className="text-sm text-gray-600">Secondary coverage detected — COB review required</p>
                </div>
              </div>
              <Badge variant="warning">Needs Review</Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Issue Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Issues to Resolve</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 ${eobUploaded ? 'bg-green-100' : 'bg-amber-100'}`}>
                    {eobUploaded ? (
                      <CheckCircle2 className="w-3 h-3 text-green-600" />
                    ) : (
                      <div className="w-2 h-2 bg-amber-500 rounded-full" />
                    )}
                  </div>
                  <span className="text-sm text-gray-700">Missing EOB attachment from primary payer</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 ${secondaryPayerAdded ? 'bg-green-100' : 'bg-amber-100'}`}>
                    {secondaryPayerAdded ? (
                      <CheckCircle2 className="w-3 h-3 text-green-600" />
                    ) : (
                      <div className="w-2 h-2 bg-amber-500 rounded-full" />
                    )}
                  </div>
                  <span className="text-sm text-gray-700">Secondary payer details not complete</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                    <CheckCircle2 className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700">Subscriber relationship confirmed (Parent)</span>
                </li>
              </ul>
            </div>

            {/* Patient & Insurance Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Patient Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Patient:</span>
                    <span className="font-medium text-gray-900">{demoBPatient.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">DOB:</span>
                    <span className="font-medium text-gray-900">{demoBPatient.date_of_birth}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subscriber:</span>
                    <span className="font-medium text-gray-900">{demoBSubscriber.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Relationship:</span>
                    <span className="font-medium text-gray-900">Child</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Coverage Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Primary:</span>
                    <span className="font-medium text-gray-900">Delta Dental</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Group #:</span>
                    <span className="font-medium text-gray-900">GRP-4421</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Secondary:</span>
                    <span className="font-medium text-gray-900">Guardian Dental</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">EOB Required:</span>
                    <Badge variant="warning">Yes</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-semibold text-gray-900">Required Actions</h3>

              {/* Add EOB */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">Upload Primary Payer EOB</h4>
                    <p className="text-sm text-gray-600">
                      Attach the Explanation of Benefits from Delta Dental
                    </p>
                  </div>
                  {eobUploaded && (
                    <Badge variant="success">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Added
                    </Badge>
                  )}
                </div>
                {!eobUploaded ? (
                  <Button variant="outline" onClick={handleAddEOB}>
                    <Upload className="w-4 h-4 mr-2" />
                    Add EOB Attachment
                  </Button>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FileText className="w-4 h-4" />
                    <span>delta_dental_eob_20260518.pdf</span>
                  </div>
                )}
              </div>

              {/* Add Secondary Payer Details */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">Confirm Secondary Payer Details</h4>
                    <p className="text-sm text-gray-600">
                      Verify Guardian Dental group number and subscriber ID
                    </p>
                  </div>
                  {secondaryPayerAdded && (
                    <Badge variant="success">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Confirmed
                    </Badge>
                  )}
                </div>
                {!secondaryPayerAdded ? (
                  <Button variant="outline" onClick={handleAddSecondaryPayer}>
                    Confirm Secondary Payer
                  </Button>
                ) : (
                  <div className="text-sm text-gray-600">
                    Guardian Dental details verified
                  </div>
                )}
              </div>
            </div>

            {/* Final Actions */}
            <div className="flex items-center justify-between pt-4 border-t">
              <Button variant="ghost">
                Send Back to Dentist
              </Button>
              <div className="flex items-center gap-3">
                <Link to="/dashboard">
                  <Button variant="outline">
                    Save for Later
                  </Button>
                </Link>
                <Link to="/claim-review/demo-b">
                  <Button disabled={!isComplete}>
                    Approve for Attestation
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Queue Items (Empty State) */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Additional Items</h3>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500">
              <UserCog className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No other claims pending review</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
