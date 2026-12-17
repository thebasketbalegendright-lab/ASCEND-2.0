import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserPlus, CheckCircle } from 'lucide-react';

interface FormData {
  id: string;
  fullName: string;
  position: string;
  certification: string;
  age: string;
}

interface AscenderSignUpFormProps {
  onComplete?: (data: FormData) => void;
}

export function AscenderSignUpForm({ onComplete }: AscenderSignUpFormProps) {
  const [formData, setFormData] = useState<FormData>({
    id: '',
    fullName: '',
    position: '',
    certification: '',
    age: '',
  });
  
  const [submitted, setSubmitted] = useState(false);

  const positions = [
    'Point Guard',
    'Shooting Guard',
    'Small Forward',
    'Power Forward',
    'Center',
  ];

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sign-up form submitted:', formData);
    setSubmitted(true);
    if (onComplete) {
      onComplete(formData);
    }
    // Here you would typically send data to backend
  };

  if (submitted) {
    return (
      <div className="animate-fade-in">
        <Card className="border-2 border-green-500/50 bg-green-500/5">
          <CardContent className="p-12 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Registration Successful!</h2>
            <p className="text-muted-foreground mb-6">
              Welcome to UBA, {formData.fullName}! Your Ascender profile has been created.
            </p>
            <div className="max-w-md mx-auto bg-card border border-border rounded-lg p-4 text-left">
              <h3 className="font-semibold mb-3 text-primary">Your Profile Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Player ID:</span>
                  <span className="font-medium">{formData.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Full Name:</span>
                  <span className="font-medium">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Position:</span>
                  <span className="font-medium">{formData.position}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Certification:</span>
                  <span className="font-medium">{formData.certification}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Age:</span>
                  <span className="font-medium">{formData.age}</span>
                </div>
              </div>
            </div>
            <Button 
              className="gradient-primary mt-6"
              onClick={() => window.location.reload()}
            >
              Access Your Portal
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl">Ascender Sign Up</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Join the UBA league as a player
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Player ID */}
            <div>
              <label htmlFor="id" className="block text-sm font-medium mb-2">
                Player ID <span className="text-red-500">*</span>
              </label>
              <input
                id="id"
                type="text"
                required
                value={formData.id}
                onChange={(e) => handleChange('id', e.target.value)}
                placeholder="Enter your unique player ID"
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <p className="text-xs text-muted-foreground mt-1">
                A unique identifier for your player profile
              </p>
            </div>

            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            {/* Position */}
            <div>
              <label htmlFor="position" className="block text-sm font-medium mb-2">
                Position <span className="text-red-500">*</span>
              </label>
              <select
                id="position"
                required
                value={formData.position}
                onChange={(e) => handleChange('position', e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              >
                <option value="">Select your position</option>
                {positions.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </select>
            </div>

            {/* Certification */}
            <div>
              <label htmlFor="certification" className="block text-sm font-medium mb-2">
                Certification/Study Program <span className="text-red-500">*</span>
              </label>
              <input
                id="certification"
                type="text"
                required
                value={formData.certification}
                onChange={(e) => handleChange('certification', e.target.value)}
                placeholder="e.g., Sports Science, Business Management, etc."
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <p className="text-xs text-muted-foreground mt-1">
                The certification or field of study you're currently pursuing
              </p>
            </div>

            {/* Age */}
            <div>
              <label htmlFor="age" className="block text-sm font-medium mb-2">
                Age <span className="text-red-500">*</span>
              </label>
              <input
                id="age"
                type="number"
                required
                min="15"
                max="50"
                value={formData.age}
                onChange={(e) => handleChange('age', e.target.value)}
                placeholder="Enter your age"
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button 
                type="submit"
                className="w-full gradient-primary text-lg py-6"
              >
                Complete Sign Up
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
