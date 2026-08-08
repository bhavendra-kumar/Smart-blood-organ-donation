'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { H2, P } from '@/components/ui/typography';
import { HeartPulse, ArrowLeft, Loader2, User, Building2 } from 'lucide-react';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get('role') === 'hospital' ? 'hospital' : 'donor';

  const [role, setRole] = useState<'donor' | 'hospital'>(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [donationInterest, setDonationInterest] = useState<'blood' | 'organ' | 'both'>('blood');
  const [organType, setOrganType] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (role === 'donor') {
      if ((donationInterest === 'blood' || donationInterest === 'both') && !bloodGroup) {
        setError('Blood group is required for blood donation.');
        setIsLoading(false);
        return;
      }
      if ((donationInterest === 'organ' || donationInterest === 'both') && !organType) {
        setError('Please specify the organ(s) for donation.');
        setIsLoading(false);
        return;
      }
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          bloodGroup: donationInterest !== 'organ' ? bloodGroup : undefined,
          organType: donationInterest !== 'blood' ? organType : undefined,
          donationInterest: role === 'donor' ? donationInterest : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      if (role === 'hospital') {
        router.push('/hospital-dashboard');
      } else {
        router.push('/donor');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-lg p-8 bg-white border-gray-100 shadow-xl rounded-2xl">
      <div className="flex flex-col items-center mb-8">
        <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <HeartPulse className="h-6 w-6 text-red-600" />
        </div>
        <H2 className="text-2xl font-bold text-gray-900">Join the Network</H2>
        <P className="text-gray-500 text-center mt-2">
          Create an account to start saving lives today.
        </P>
      </div>

      <div className="flex p-1 mb-8 bg-gray-100 rounded-xl">
        <button
          className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-lg transition-all ${role === 'donor' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          onClick={() => setRole('donor')}
          type="button"
        >
          <User className="w-4 h-4 mr-2" />
          Donor
        </button>
        <button
          className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-lg transition-all ${role === 'hospital' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          onClick={() => setRole('hospital')}
          type="button"
        >
          <Building2 className="w-4 h-4 mr-2" />
          Hospital
        </button>
      </div>

      <form onSubmit={handleRegister} className="space-y-5">
        {error && (
          <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="name">
            {role === 'donor' ? 'Full Name' : 'Hospital Name'}
          </label>
          <Input
            id="name"
            type="text"
            placeholder={role === 'donor' ? ' Enter Your Name..' : 'Enter Hospital Name..'}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="email">
            Email Address
          </label>
          <Input
            id="email"
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11"
          />
        </div>

        {role === 'donor' && (
          <>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Donation Interest
              </label>
              <div className="flex gap-4 mt-1">
                <label className="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer">
                  <input type="radio" checked={donationInterest === 'blood'} onChange={() => setDonationInterest('blood')} className="text-red-600 focus:ring-red-500" />
                  <span>Blood</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer">
                  <input type="radio" checked={donationInterest === 'organ'} onChange={() => setDonationInterest('organ')} className="text-red-600 focus:ring-red-500" />
                  <span>Organ</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer">
                  <input type="radio" checked={donationInterest === 'both'} onChange={() => setDonationInterest('both')} className="text-red-600 focus:ring-red-500" />
                  <span>Both</span>
                </label>
              </div>
            </div>

            {(donationInterest === 'blood' || donationInterest === 'both') && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700" htmlFor="bloodGroup">
                  Blood Group
                </label>
                <select
                  id="bloodGroup"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  required
                >
                  <option value="" disabled>Select Blood Group</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
            )}

            {(donationInterest === 'organ' || donationInterest === 'both') && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700" htmlFor="organType">
                  Organ Details
                </label>
                <Input
                  id="organType"
                  type="text"
                  placeholder="e.g., Kidney, Liver, Bone Marrow"
                  value={organType}
                  onChange={(e) => setOrganType(e.target.value)}
                  required
                  className="h-11"
                />
              </div>
            )}
          </>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700" htmlFor="password">
            Password
          </label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="h-11"
            minLength={8}
          />
        </div>

        <Button
          type="submit"
          className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl mt-2"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Registering...
            </>
          ) : (
            'Create Account'
          )}
        </Button>
      </form>

      <div className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-red-600 hover:text-red-500">
          Log in here
        </Link>
      </div>
    </Card>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="p-4 md:p-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <Suspense fallback={<Loader2 className="h-8 w-8 animate-spin text-red-600" />}>
          <RegisterForm />
        </Suspense>
      </div>
    </div>
  );
}
