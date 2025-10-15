import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ReasoningForm } from './_components/reasoning-form';
import { BrainCircuit } from 'lucide-react';

export default function ReasoningPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">AI Legal Reasoning Assistant</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="w-6 h-6" />
            Decision-Making Support
          </CardTitle>
          <CardDescription>
            Leverage AI to analyze legal questions, providing structured reasoning and conclusions to support your decision-making process.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ReasoningForm />
        </CardContent>
      </Card>
    </div>
  );
}
