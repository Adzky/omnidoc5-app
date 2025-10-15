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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { validateLegalTranslation, type ValidateLegalTranslationOutput } from '@/ai/flows/validate-legal-translation';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  sourceText: z.string().min(1, 'Source text is required.'),
  translatedText: z.string().min(1, 'Translated text is required.'),
  sourceLanguage: z.enum(['Indonesian', 'Korean']),
  translatedLanguage: z.enum(['Indonesian', 'Korean']),
}).refine(data => data.sourceLanguage !== data.translatedLanguage, {
  message: "Source and translated languages must be different.",
  path: ["translatedLanguage"],
});

export function ValidationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidateLegalTranslationOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sourceText: '',
      translatedText: '',
      sourceLanguage: 'Indonesian',
      translatedLanguage: 'Korean',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setValidationResult(null);
    try {
      const result = await validateLegalTranslation(values);
      setValidationResult(result);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error validating translation',
        description: 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const sourceLang = form.watch('sourceLanguage');

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
              control={form.control}
              name="sourceLanguage"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Language Pair</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue('translatedLanguage', value === 'Indonesian' ? 'Korean' : 'Indonesian');
                      }}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Indonesian" />
                        </FormControl>
                        <FormLabel className="font-normal">Indonesian to Korean</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Korean" />
                        </FormControl>
                        <FormLabel className="font-normal">Korean to Indonesian</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          
          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="sourceText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source Text ({sourceLang})</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter the original legal text..."
                      className="min-h-[200px]"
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
                  <FormLabel>Translated Text ({sourceLang === 'Indonesian' ? 'Korean' : 'Indonesian'})</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter the translated legal text..."
                      className="min-h-[200px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Validate
          </Button>
        </form>
      </Form>
      {validationResult && (
        <Card className={cn("mt-6", validationResult.isValid ? "bg-green-100 dark:bg-green-900/20" : "bg-red-100 dark:bg-red-900/20")}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {validationResult.isValid ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
              Validation Result: {validationResult.isValid ? 'Valid' : 'Invalid'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-semibold">Reasoning:</p>
            <p className="text-sm">{validationResult.reasoning}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
