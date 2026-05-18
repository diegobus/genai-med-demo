import { Link } from 'react-router';
import { Clock, CheckCircle2, FileCheck, ArrowRight, Zap, Shield, Target } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            AI Claims Copilot for Dental Practices
          </div>

          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Submit dental claims in <span className="text-teal-600">90 seconds</span>, not 12 minutes
          </h1>

          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            ClaimPilot Dental turns a short post-procedure conversation into a validated ADA Dental Claim Form PDF, with human review before submission.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/demo-selector">
              <Button size="lg" className="w-full sm:w-auto">
                Start Live Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              See How It Works
            </Button>
          </div>
        </div>

        {/* Value Props */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <Card>
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Time back for dentists</h3>
              <p className="text-gray-600">
                Fewer clicks, fewer screens, less scrolling. Get back to patient care instead of paperwork.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fewer claim errors</h3>
              <p className="text-gray-600">
                AI pre-populates fields from verified sources and flags missing information before submission.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Payer-ready output</h3>
              <p className="text-gray-600">
                Generates ADA Dental Claim Form PDFs and prepares submission packets automatically.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Before/After Comparison */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Traditional vs. ClaimPilot Workflow
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Traditional */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">Old</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Traditional Workflow</h3>
              </div>

              <ul className="space-y-3">
                {[
                  '8+ screens to navigate',
                  '70+ fields to fill manually',
                  'Manual subscriber lookup',
                  'Manual procedure coding',
                  'Manual PDF or portal entry',
                  '10–15 minutes per claim'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ClaimPilot */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">ClaimPilot Workflow</h3>
              </div>

              <ul className="space-y-3">
                {[
                  '1 short conversation',
                  '1 review screen',
                  'Auto-filled patient, payer, provider metadata',
                  'Human confirmation required',
                  'ADA PDF generated automatically',
                  'Under 90 seconds'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl p-12 text-center text-white">
          <Target className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl font-bold mb-4">
            From chairside note to payer-ready claim in under 90 seconds
          </h2>
          <p className="text-xl mb-8 text-teal-50">
            Experience the AI claims copilot built for small and medium dental practices.
          </p>
          <Link to="/demo-selector">
            <Button size="lg" variant="outline" className="bg-white text-teal-700 hover:bg-gray-50">
              Try Interactive Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
