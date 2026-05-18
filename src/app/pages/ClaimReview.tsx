import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { FileText, CheckCircle2, AlertCircle, Info, ChevronRight, Edit, Shield } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { DemoBanner } from '../components/DemoBanner';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { demoAPatient, demoASubscriber, demoAInsurance, demoAProcedure, demoAProvider } from '../data/mockData';

export function ClaimReview() {
  const { demo } = useParams();
  const [showFieldDrawer, setShowFieldDrawer] = useState(false);
  const [selectedField, setSelectedField] = useState<any>(null);

  const isDemoA = demo === 'demo-a';
  const patientName = isDemoA ? demoAPatient.name : 'Ethan Chen';
  const payerName = isDemoA ? demoAInsurance.payer_name : 'Delta Dental';

  const validationChecklist = [
    { label: 'Patient demographics complete', status: 'complete' },
    { label: 'Subscriber information complete', status: 'complete' },
    { label: 'Payer ID verified', status: 'complete' },
    { label: 'Procedure date present', status: 'complete' },
    { label: 'Tooth and surface present', status: 'complete' },
    { label: 'CDT code mapped', status: 'complete' },
    { label: 'Fee pulled from practice fee schedule', status: 'complete' },
    { label: 'Place of service populated', status: 'complete' },
    { label: 'Provider NPI and TIN present', status: 'complete' },
    { label: 'No other coverage detected', status: isDemoA ? 'complete' : 'warning' },
    { label: 'No attachments required', status: 'complete' },
    { label: 'Provider attestation required', status: 'pending' },
  ];

  const handleFieldClick = (field: any) => {
    setSelectedField(field);
    setShowFieldDrawer(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      <Navigation />

      <div className="max-w-[1800px] mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Review ADA Claim Draft</h1>
            <div className="flex items-center gap-3">
              <span className="text-gray-600">Patient: {patientName}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">Payer: {payerName}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="success">
              <CheckCircle2 className="w-4 h-4 mr-1" />
              Ready for Attestation
            </Badge>
            <div className="text-right">
              <div className="text-sm text-gray-600">Confidence Score</div>
              <div className="text-2xl font-bold text-green-600">96%</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left: Conversation Summary */}
          <div className="lg:col-span-3">
            <Card className="mb-6">
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Conversation Summary</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs font-medium text-gray-500 mb-1">Procedure</div>
                  <div className="text-sm font-semibold text-gray-900">{demoAProcedure.description}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs font-medium text-gray-500 mb-1">Tooth & Surface</div>
                  <div className="text-sm font-semibold text-gray-900">
                    #{demoAProcedure.tooth_number_or_letter} - {demoAProcedure.tooth_surface}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs font-medium text-gray-500 mb-1">Status</div>
                  <div className="text-sm font-semibold text-gray-900">Completed Service</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs font-medium text-gray-500 mb-1">Other Coverage</div>
                  <div className="text-sm font-semibold text-gray-900">None</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Validation Checklist</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {validationChecklist.map((item, i) => {
                    let icon = <CheckCircle2 className="w-4 h-4 text-green-600" />;
                    let textColor = 'text-gray-700';

                    if (item.status === 'warning') {
                      icon = <AlertCircle className="w-4 h-4 text-amber-600" />;
                      textColor = 'text-amber-900';
                    } else if (item.status === 'pending') {
                      icon = <Info className="w-4 h-4 text-blue-600" />;
                      textColor = 'text-blue-900';
                    }

                    return (
                      <div key={i} className="flex items-start gap-2">
                        {icon}
                        <span className={`text-sm ${textColor}`}>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center: ADA Form Preview */}
          <div className="lg:col-span-6">
            <Card>
              <CardHeader className="bg-blue-50 border-b-2 border-blue-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-blue-700" />
                    <h3 className="font-semibold text-gray-900">ADA Dental Claim Form Preview</h3>
                  </div>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Fields
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {/* Simulated ADA Form */}
                <div className="bg-white p-6 font-mono text-xs">
                  {/* Header Section */}
                  <div className="border-4 border-black p-2 mb-2">
                    <div className="text-center font-bold mb-2">ADA DENTAL CLAIM FORM</div>
                    <div className="grid grid-cols-2 gap-2 border-t-2 border-black pt-2">
                      <div
                        className="border-2 border-green-500 bg-green-50 p-2 rounded cursor-pointer hover:bg-green-100"
                        onClick={() => handleFieldClick({ field: 'Transaction Type', value: 'Statement of Actual Services', source: 'Confirmed by dentist' })}
                      >
                        <div className="font-semibold">1. TYPE OF TRANSACTION</div>
                        <div className="pl-2 mt-1">☑ Statement of Actual Services</div>
                        <div className="pl-2">☐ Request for Predetermination/Preauthorization</div>
                      </div>
                      <div className="border-2 border-blue-500 bg-blue-50 p-2 rounded">
                        <div className="font-semibold">2. PREDETERMINATION/PREAUTH NUMBER</div>
                        <div className="pl-2 mt-1">N/A</div>
                      </div>
                    </div>
                  </div>

                  {/* Dental Benefit Plan Section */}
                  <div className="border-2 border-black p-2 mb-2">
                    <div className="font-bold mb-2 bg-gray-200 p-1">DENTAL BENEFIT PLAN INFORMATION</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="border-2 border-purple-500 bg-purple-50 p-2 rounded">
                        <div className="font-semibold">3. COMPANY/PLAN NAME</div>
                        <div className="pl-2 mt-1">{demoAInsurance.payer_name}</div>
                      </div>
                      <div className="border-2 border-purple-500 bg-purple-50 p-2 rounded">
                        <div className="font-semibold">4. PAYER ID</div>
                        <div className="pl-2 mt-1">{demoAInsurance.payer_id}</div>
                      </div>
                    </div>
                  </div>

                  {/* Subscriber Information */}
                  <div className="border-2 border-black p-2 mb-2">
                    <div className="font-bold mb-2 bg-gray-200 p-1">SUBSCRIBER INFORMATION</div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="border-2 border-blue-500 bg-blue-50 p-2 rounded">
                        <div className="font-semibold">5. SUBSCRIBER NAME</div>
                        <div className="pl-2 mt-1">{demoASubscriber.name}</div>
                      </div>
                      <div className="border-2 border-blue-500 bg-blue-50 p-2 rounded">
                        <div className="font-semibold">6. DOB</div>
                        <div className="pl-2 mt-1">{demoASubscriber.date_of_birth}</div>
                      </div>
                      <div className="border-2 border-blue-500 bg-blue-50 p-2 rounded">
                        <div className="font-semibold">7. GENDER</div>
                        <div className="pl-2 mt-1">{demoASubscriber.gender}</div>
                      </div>
                    </div>
                    <div className="border-2 border-blue-500 bg-blue-50 p-2 rounded mt-2">
                      <div className="font-semibold">8. GROUP NUMBER</div>
                      <div className="pl-2 mt-1">{demoASubscriber.plan_group_number}</div>
                    </div>
                  </div>

                  {/* Patient Information */}
                  <div className="border-2 border-black p-2 mb-2">
                    <div className="font-bold mb-2 bg-gray-200 p-1">PATIENT INFORMATION</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="border-2 border-blue-500 bg-blue-50 p-2 rounded">
                        <div className="font-semibold">9. PATIENT NAME</div>
                        <div className="pl-2 mt-1">{demoAPatient.name}</div>
                      </div>
                      <div className="border-2 border-green-500 bg-green-50 p-2 rounded">
                        <div className="font-semibold">10. RELATIONSHIP TO SUBSCRIBER</div>
                        <div className="pl-2 mt-1">☑ Self ☐ Spouse ☐ Dependent Child ☐ Other</div>
                      </div>
                    </div>
                  </div>

                  {/* Record of Services */}
                  <div className="border-2 border-black p-2 mb-2">
                    <div className="font-bold mb-2 bg-gray-200 p-1">RECORD OF SERVICES PROVIDED</div>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-400 p-1 text-left text-[10px]">Date</th>
                            <th className="border border-gray-400 p-1 text-left text-[10px]">Tooth</th>
                            <th className="border border-gray-400 p-1 text-left text-[10px]">Surface</th>
                            <th className="border border-gray-400 p-1 text-left text-[10px]">Code</th>
                            <th className="border border-gray-400 p-1 text-left text-[10px]">Description</th>
                            <th className="border border-gray-400 p-1 text-right text-[10px]">Fee</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-2 border-teal-500 bg-teal-50">
                            <td className="border border-gray-400 p-1">{demoAProcedure.procedure_date}</td>
                            <td className="border border-gray-400 p-1">{demoAProcedure.tooth_number_or_letter}</td>
                            <td className="border border-gray-400 p-1">{demoAProcedure.tooth_surface}</td>
                            <td className="border border-gray-400 p-1 border-2 border-yellow-500 bg-yellow-50 font-bold">
                              {demoAProcedure.cdt_code}
                            </td>
                            <td className="border border-gray-400 p-1">{demoAProcedure.description}</td>
                            <td className="border border-gray-400 p-1 text-right border-2 border-green-500 bg-green-50">
                              ${demoAProcedure.fee}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Billing Provider */}
                  <div className="border-2 border-black p-2 mb-2">
                    <div className="font-bold mb-2 bg-gray-200 p-1">BILLING DENTIST OR DENTAL ENTITY</div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="border-2 border-indigo-500 bg-indigo-50 p-2 rounded">
                        <div className="font-semibold">Provider NPI</div>
                        <div className="pl-2 mt-1">{demoAProvider.NPI}</div>
                      </div>
                      <div className="border-2 border-indigo-500 bg-indigo-50 p-2 rounded">
                        <div className="font-semibold">License Number</div>
                        <div className="pl-2 mt-1">{demoAProvider.license_number}</div>
                      </div>
                      <div className="border-2 border-indigo-500 bg-indigo-50 p-2 rounded">
                        <div className="font-semibold">TIN</div>
                        <div className="pl-2 mt-1">{demoAProvider.TIN}</div>
                      </div>
                    </div>
                    <div className="border-2 border-indigo-500 bg-indigo-50 p-2 rounded mt-2">
                      <div className="font-semibold">Address</div>
                      <div className="pl-2 mt-1">{demoAProvider.address}</div>
                    </div>
                  </div>

                  {/* Treating Provider */}
                  <div className="border-2 border-black p-2">
                    <div className="font-bold mb-2 bg-gray-200 p-1">TREATING DENTIST</div>
                    <div className="border-2 border-red-200 bg-red-50 p-2 rounded">
                      <div className="font-semibold flex items-center gap-2">
                        <Shield className="w-4 h-4 text-red-700" />
                        PROVIDER SIGNATURE/ATTESTATION REQUIRED
                      </div>
                      <div className="pl-2 mt-2 text-red-800">
                        {demoAProvider.name}
                      </div>
                      <div className="pl-2 mt-1 text-red-600 font-semibold">
                        [ SIGNATURE REQUIRED BEFORE SUBMISSION ]
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="border-t-2 p-4 bg-gray-50">
                  <div className="text-xs font-semibold mb-2">Field Status Legend:</div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-green-500 bg-green-50 rounded" />
                      <span>Verified from system</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-blue-500 bg-blue-50 rounded" />
                      <span>From patient record</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-yellow-500 bg-yellow-50 rounded" />
                      <span>Needs confirmation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-red-500 bg-red-50 rounded" />
                      <span>Missing / Required</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: Actions */}
          <div className="lg:col-span-3">
            <Card className="sticky top-6">
              <CardHeader>
                <h3 className="font-semibold text-gray-900">Actions</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Claim Fields
                </Button>

                <Link to={`/attestation/${demo}`} className="block">
                  <Button className="w-full">
                    <Shield className="w-4 h-4 mr-2" />
                    Attest & Generate PDF
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>

                <Button variant="outline" className="w-full">
                  Send to Office Manager
                </Button>

                <div className="pt-4 border-t">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-700 mt-0.5" />
                      <p className="text-xs text-blue-800">
                        Click any highlighted field in the form to see its source and confidence level
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-gray-600 space-y-1">
                    <div className="flex justify-between">
                      <span>Total Fields:</span>
                      <span className="font-medium">28</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Auto-filled:</span>
                      <span className="font-medium text-green-600">26</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Manual Entry:</span>
                      <span className="font-medium text-blue-600">2</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time Saved:</span>
                      <span className="font-medium text-teal-600">~11 min</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Field Detail Drawer */}
      {showFieldDrawer && selectedField && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-end z-50" onClick={() => setShowFieldDrawer(false)}>
          <div className="bg-white w-96 h-full shadow-2xl p-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Field Source</h3>
              <button onClick={() => setShowFieldDrawer(false)} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-sm font-medium text-gray-500 mb-1">Field</div>
                <div className="text-lg font-semibold text-gray-900">{selectedField.field}</div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-500 mb-1">Value</div>
                <div className="font-mono bg-gray-100 p-3 rounded-lg">{selectedField.value}</div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-500 mb-1">Source</div>
                <div className="text-gray-900">{selectedField.source}</div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-500 mb-1">Confidence</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '96%' }} />
                  </div>
                  <span className="font-semibold text-gray-900">96%</span>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-500 mb-1">Requires Confirmation</div>
                <Badge variant="success">No</Badge>
              </div>

              <div className="pt-4 border-t">
                <Button variant="outline" className="w-full mb-2">
                  Edit Value
                </Button>
                <Button variant="ghost" className="w-full">
                  Mark Uncertain
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
