'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getLegalDecisionMakingSupport, type GetLegalDecisionMakingSupportOutput } from '@/ai/flows/get-legal-decision-making-support';
import { Loader2, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { MarkdownRenderer } from '@/components/markdown-renderer';

const formSchema = z.object({
  legalQuestion: z.string().min(1, 'Legal question is required.'),
  relevantContext: z.string().optional(),
});

export function ReasoningForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GetLegalDecisionMakingSupportOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      legalQuestion: '',
      relevantContext: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await getLegalDecisionMakingSupport(values);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error getting reasoning support',
        description: 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="legalQuestion"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Legal Question</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter the legal question you need help with..."
                    className="min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="relevantContext"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Relevant Context (Optional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Provide any background information, case details, or relevant facts..."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Analysis
          </Button>
        </form>
      </Form>
      {result && (
        <Card className="mt-6 bg-secondary/50">
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <Sparkles className="w-5 h-5 text-accent" />
              AI Analysis
            </CardTitle>
            <CardDescription>The AI has provided the following reasoning and conclusion.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Reasoning</h3>
              <div className="p-4 bg-background rounded-md">
                <MarkdownRenderer content={result.reasoning} />
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Conclusion</h3>
              <div className="p-4 bg-background rounded-md">
                <MarkdownRenderer content={result.conclusion} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}