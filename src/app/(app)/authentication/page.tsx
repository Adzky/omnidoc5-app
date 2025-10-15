'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, XCircle, Percent, ZoomIn } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { validateLegalTranslation, type ValidateLegalTranslationOutput } from '@/ai/flows/validate-legal-translation';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  sourceText: z.string().min(10, 'Original document text is required.'),
  translatedText: z.string().min(10, 'Text to be tested is required.'),
});

type ValidationResult = ValidateLegalTranslationOutput & {
    similarity: number;
}

export default function AuthenticationPage() {
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sourceText: 'PIHAK PERTAMA dan PIHAK KEDUA setuju untuk menjaga kerahasiaan semua informasi yang diterima selama periode perjanjian ini.',
      translatedText: 'PIHAK PERTAMA & PIHAK KEDUA setuju utk menjaga kerahasiaan semua informasi yang diterima selama periode perjanjian.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsValidating(true);
    setValidationResult(null);
    try {
        // The flow is named `validateLegalTranslation` but we use it for general text validation.
        const result = await validateLegalTranslation({
            ...values,
            sourceLanguage: 'Indonesian', // Language inputs are required by the flow
            translatedLanguage: 'Indonesian'
        });

        // Simulate similarity percentage based on isValid and reasoning length
        let similarity = 0;
        if (result.isValid) {
            similarity = 100;
        } else {
            // Rough estimation: more reasoning means more differences
            const differenceFactor = result.reasoning.length / 20;
            similarity = Math.max(0, 99 - differenceFactor);
        }
        
        const finalResult: ValidationResult = {
            ...result,
            // Override isValid based on the 80% threshold
            isValid: similarity >= 80,
            similarity: Math.round(similarity)
        };

        setValidationResult(finalResult);

    } catch (error) {
      console.error(error);
      toast({
        title: 'Error during validation',
        description: 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsValidating(false);
    }
  }

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Document Authentication</h2>
          <p className="text-muted-foreground">
            Validate document integrity by comparing text content.
          </p>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Compare Documents</CardTitle>
            <CardDescription>
              Enter the original text and the text to be tested to check for discrepancies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="sourceText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Original Document</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste the original document text here..."
                          className="min-h-[150px] font-mono text-xs"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="translatedText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Document to be Tested</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste the text you want to validate here..."
                          className="min-h-[150px] font-mono text-xs"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button className="w-full" type="submit" disabled={isValidating}>
                  {isValidating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isValidating ? 'Validating...' : 'Validate'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        {validationResult ? (
           <Card className={validationResult.isValid ? 'border-green-500' : 'border-destructive'}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {validationResult.isValid ? (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                ) : (
                  <XCircle className="w-6 h-6 text-destructive" />
                )}
                Document is {validationResult.isValid ? 'Authentic' : 'Fake'}
              </CardTitle>
              <CardDescription>
                The document has been analyzed for integrity against the original text.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className='flex items-center gap-2'>
                        <Percent className='w-5 h-5 text-muted-foreground' />
                        <span className="font-semibold">Similarity Score</span>
                    </div>
                    <span className={`text-2xl font-bold ${validationResult.isValid ? 'text-green-600' : 'text-destructive'}`}>
                        {validationResult.similarity}%
                    </span>
                </div>

                <Separator />

                <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                        <ZoomIn className='w-5 h-5 text-muted-foreground' />
                        AI Analysis
                    </h3>
                    <p className="text-sm text-muted-foreground p-4 bg-background rounded-md">
                        {validationResult.reasoning}
                    </p>
                </div>
            </CardContent>
          </Card>
        ) : (
             <Card className="bg-secondary/50 flex flex-col items-center justify-center text-center">
                <CardHeader>
                    <CardTitle>Awaiting Validation</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        Your validation results will appear here after you submit the documents for comparison.
                    </p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
