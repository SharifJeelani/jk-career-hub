// file: app/(auth)/onboarding/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { JK_DISTRICTS, RESERVATION_CATEGORIES } from '@/lib/types/common';
import { User, MapPin, GraduationCap, Bell, ChevronRight, Loader2 } from 'lucide-react';

const QUALIFICATIONS = [
  '10th Pass', '12th Pass', 'Graduation', 'Post Graduation',
  'Diploma', 'ITI', 'B.Tech', 'M.Tech', 'MBBS', 'BDS',
  'LLB', 'B.Ed', 'M.Ed', 'PhD', 'Other',
];

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    district: '',
    qualification: '',
    gender: '',
    category: '',
    date_of_birth: '',
    interested_categories: [] as string[],
  });

  const updateForm = (field: string, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleCategory = (cat: string) => {
    setForm((prev) => ({
      ...prev,
      interested_categories: prev.interested_categories.includes(cat)
        ? prev.interested_categories.filter((c) => c !== cat)
        : [...prev.interested_categories, cat],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/login');
      return;
    }

    await supabase
      .from('users')
      .update({
        name: form.name,
        district: form.district,
        qualification: form.qualification,
        gender: form.gender,
        category: form.category,
        date_of_birth: form.date_of_birth || null,
        interested_categories: form.interested_categories,
      })
      .eq('auth_id', user.id);

    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-dark-950">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold">Complete Your Profile</h1>
          <p className="text-dark-400 mt-1">Help us personalize your experience</p>
          <div className="flex gap-1 justify-center mt-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1 w-16 rounded-full transition-colors ${
                  s <= step ? 'bg-primary-500' : 'bg-dark-700'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="card p-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary-400 mb-4">
                <User className="h-5 w-5" />
                <h2 className="font-semibold">Basic Info</h2>
              </div>
              <div>
                <label className="label">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateForm('name', e.target.value)}
                  className="input"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="label">Gender</label>
                <div className="flex gap-2">
                  {['Male', 'Female', 'Other'].map((g) => (
                    <button
                      key={g}
                      onClick={() => updateForm('gender', g.toLowerCase())}
                      className={`btn flex-1 ${
                        form.gender === g.toLowerCase() ? 'btn-primary' : 'btn-secondary'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Date of Birth</label>
                <input
                  type="date"
                  value={form.date_of_birth}
                  onChange={(e) => updateForm('date_of_birth', e.target.value)}
                  className="input"
                />
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={!form.name}
                className="btn-primary w-full justify-center py-3 mt-4"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary-400 mb-4">
                <MapPin className="h-5 w-5" />
                <h2 className="font-semibold">Location & Education</h2>
              </div>
              <div>
                <label className="label">District</label>
                <select
                  value={form.district}
                  onChange={(e) => updateForm('district', e.target.value)}
                  className="input"
                >
                  <option value="">Select district</option>
                  {JK_DISTRICTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Qualification</label>
                <select
                  value={form.qualification}
                  onChange={(e) => updateForm('qualification', e.target.value)}
                  className="input"
                >
                  <option value="">Select qualification</option>
                  {QUALIFICATIONS.map((q) => (
                    <option key={q} value={q}>{q}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => updateForm('category', e.target.value)}
                  className="input"
                >
                  <option value="">Select category</option>
                  {RESERVATION_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center py-3">
                  Back
                </button>
                <button onClick={() => setStep(3)} className="btn-primary flex-1 justify-center py-3">
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary-400 mb-4">
                <Bell className="h-5 w-5" />
                <h2 className="font-semibold">Interests</h2>
              </div>
              <p className="text-sm text-dark-400">Select categories you&apos;re interested in:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Government Jobs', 'Bank Jobs', 'Teaching', 'Defence',
                  'Engineering', 'Medical', 'University Admissions',
                  'Scholarships', 'Entrance Exams', 'Results',
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`badge px-3 py-1.5 text-sm cursor-pointer transition-colors ${
                      form.interested_categories.includes(cat)
                        ? 'bg-primary-500 text-white'
                        : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => setStep(2)} className="btn-secondary flex-1 justify-center py-3">
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn-primary flex-1 justify-center py-3"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <GraduationCap className="h-4 w-4" />
                      Get Started
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={() => router.push('/')}
          className="btn-ghost w-full justify-center mt-4 text-sm"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
