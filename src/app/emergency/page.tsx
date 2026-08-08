'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { H2, P } from '@/components/ui/typography';
import { HeartPulse, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

export default function EmergencyPage() {
  const router = useRouter();
  const [patientName, setPatientName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [unitsRequired, setUnitsRequired] = useState('1');
  const [requestType, setRequestType] = useState<'blood' | 'organ'>('blood');
  const [organType, setOrganType] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!patientName || !hospitalName || !contactNumber) {
      setError('Please fill in all required fields.');
      setIsLoading(false);
      return;
    }

    if (requestType === 'blood' && (!bloodGroup || !unitsRequired)) {
      setError('Blood group and units are required for blood requests.');
      setIsLoading(false);
      return;
    }

    if (requestType === 'organ' && (!organType || !bloodGroup)) {
      setError('Organ type and patient blood group are required for organ requests.');
      setIsLoading(false);
      return;
    }

    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      // Optional redirect after success
      // setTimeout(() => router.push('/'), 3000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="w-full max-w-lg p-8 bg-white border-gray-100 shadow-xl rounded-2xl text-center">
          <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <HeartPulse className="h-8 w-8 text-green-600" />
          </div>
          <H2 className="text-3xl font-bold text-gray-900 mb-4">Request Broadcasted!</H2>
          <P className="text-gray-600 mb-8">
            Your emergency request for {requestType === 'blood' ? `${unitsRequired} unit(s) of ${bloodGroup} blood` : `a ${organType} (Patient Blood Type: ${bloodGroup})`} at {hospitalName} has been sent. We are notifying nearby compatible donors instantly.
          </P>
          <Button
            onClick={() => router.push('/')}
            className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-xl"
          >
            Return to Home
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-red-50/30">
      <div className="p-4 md:p-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg p-8 bg-white border-red-100 shadow-2xl rounded-2xl">
          <div className="flex flex-col items-center mb-8">
            <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center mb-4 border border-red-200">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
            <H2 className="text-2xl font-bold text-gray-900 text-center">Create Emergency Request</H2>
            <P className="text-gray-500 text-center mt-2">
              Fill out the details below to notify nearby donors immediately.
            </P>
          </div>

          <form onSubmit={handleRequest} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700" htmlFor="patientName">
                Patient Name
              </label>
              <Input
                id="patientName"
                type="text"
                placeholder="Jane Doe"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                required
                className="h-11"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Request Type
              </label>
              <div className="flex gap-4 mt-1">
                <label className="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer">
                  <input type="radio" checked={requestType === 'blood'} onChange={() => setRequestType('blood')} className="text-red-600 focus:ring-red-500" />
                  <span>Blood Request</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer">
                  <input type="radio" checked={requestType === 'organ'} onChange={() => setRequestType('organ')} className="text-red-600 focus:ring-red-500" />
                  <span>Organ Request</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700" htmlFor="bloodGroup">
                  {requestType === 'organ' ? 'Patient Blood Group' : 'Blood Group Required'}
                </label>
                <select
                  id="bloodGroup"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  required
                >
                  <option value="" disabled>Select Type</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>

              {requestType === 'blood' ? (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700" htmlFor="unitsRequired">
                    Units Required
                  </label>
                  <Input
                    id="unitsRequired"
                    type="number"
                    min="1"
                    max="10"
                    value={unitsRequired}
                    onChange={(e) => setUnitsRequired(e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700" htmlFor="organType">
                    Organ Required
                  </label>
                  <Input
                    id="organType"
                    type="text"
                    placeholder="e.g., Kidney, Liver"
                    value={organType}
                    onChange={(e) => setOrganType(e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700" htmlFor="hospitalName">
                Hospital Name & Location
              </label>
              <Input
                id="hospitalName"
                type="text"
                placeholder="City General Hospital, Main Ward"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700" htmlFor="contactNumber">
                Contact Number
              </label>
              <Input
                id="contactNumber"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                required
                className="h-11"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-xl mt-4 transition-all hover:scale-[1.02] shadow-lg shadow-red-200"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Broadcasting Request...
                </>
              ) : (
                'Broadcast Emergency'
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
