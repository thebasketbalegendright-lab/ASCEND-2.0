import { useState, type FormEvent } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle, UserCheck } from 'lucide-react';

export type EligibilityDivision = 'male' | 'female' | 'open';

export type EligibilityVerification = {
  age: number;
  division: EligibilityDivision;
};

const DIVISIONS: Array<{ id: EligibilityDivision; label: string }> = [
  { id: 'male', label: 'MALE' },
  { id: 'female', label: 'FEMALE' },
  { id: 'open', label: 'OPEN' },
];

export default function AgeAndDivisionEligibility({
  onVerified,
  minAge = 13,
}: {
  onVerified?: (verification: EligibilityVerification) => void;
  minAge?: number;
}) {
  const [birthYear, setBirthYear] = useState('');
  const [genderDivision, setGenderDivision] = useState<EligibilityDivision>('male');
  const [status, setStatus] = useState<'success' | 'underage' | 'invalid' | null>(null);

  const handleVerify = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const currentYear = new Date().getFullYear();
    const yearNum = parseInt(birthYear, 10);

    if (isNaN(yearNum) || yearNum < 1920 || yearNum > currentYear) {
      setStatus('invalid');
      return;
    }

    const calculatedAge = currentYear - yearNum;

    if (calculatedAge >= minAge) {
      setStatus('success');
      setTimeout(() => {
        onVerified?.({
          age: calculatedAge,
          division: genderDivision,
        });
      }, 600);
    } else {
      setStatus('underage');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-[#060b0e] border border-cyan-500/40 rounded-2xl p-6 font-mono text-gray-100 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5 border-b border-cyan-950 pb-3">
        <ShieldAlert className="w-6 h-6 text-cyan-400 animate-pulse" />
        <div>
          <h3 className="text-sm font-black tracking-widest text-white uppercase">
            ELIGIBILITY & DIVISION
          </h3>
          <p className="text-[10px] text-cyan-400/70 uppercase tracking-wider">
            ASCEND PROTOCOL CLEARANCE
          </p>
        </div>
      </div>

      <form onSubmit={handleVerify} className="space-y-5">
        {/* Birth Year Input */}
        <div>
          <label className="block text-xs font-bold text-cyan-300 uppercase mb-2">
            1. Enter Birth Year
          </label>
          <input
            type="number"
            value={birthYear}
            onChange={(e) => {
              setBirthYear(e.target.value);
              setStatus(null);
            }}
            placeholder="e.g., 2005"
            className="w-full bg-black/70 border border-cyan-900 focus:border-cyan-400 rounded-xl px-4 py-3 text-sm text-cyan-200 placeholder-gray-600 focus:outline-none transition font-mono"
            required
          />
        </div>

        {/* Division Selection (Male / Female / Open) */}
        <div>
          <label className="block text-xs font-bold text-cyan-300 uppercase mb-2">
            2. Select Competition Division
          </label>
          <div className="grid grid-cols-3 gap-2">
            {DIVISIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setGenderDivision(item.id)}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition ${
                  genderDivision === item.id
                    ? 'bg-cyan-950 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                    : 'bg-black/50 border-cyan-950 text-gray-400 hover:border-cyan-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Status Messaging */}
        {status === 'invalid' && (
          <div className="flex items-center gap-2 p-3 bg-cyan-950/40 border border-cyan-800/80 rounded-xl text-cyan-400 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 text-cyan-400" />
            <span>Please enter a valid four-digit birth year.</span>
          </div>
        )}

        {status === 'underage' && (
          <div className="flex items-center gap-2 p-3 bg-cyan-950/60 border border-cyan-700 rounded-xl text-cyan-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 text-cyan-400" />
            <span>Must be at least {minAge} years old for competitive registration.</span>
          </div>
        )}

        {status === 'success' && (
          <div className="flex items-center gap-2 p-3 bg-cyan-950/80 border border-cyan-400 rounded-xl text-cyan-300 text-xs shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-cyan-400" />
            <span>CLEARANCE GRANTED ({genderDivision.toUpperCase()} DIVISION)</span>
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-cyan-950 border border-cyan-400 text-cyan-300 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-cyan-400 hover:text-black transition duration-300 shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
        >
          <UserCheck className="w-4 h-4" />
          <span>CONFIRM ELIGIBILITY & CONTINUE</span>
        </button>
      </form>
    </div>
  );
}