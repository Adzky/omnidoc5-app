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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateIndonesianContractDraft } from '@/ai/flows/generate-indonesian-contract-draft';
import { Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const formSchema = z.object({
  templateName: z.string().min(1, 'Template is required.'),
  formData: z.string().min(1, 'Form data is required.'),
});

// Mock templates
const templates = [
  'Non-Disclosure Agreement',
  'Service Agreement',
  'Employment Contract',
];

export function IndonesianDraftForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [draft, setDraft] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      templateName: '',
      formData: '{\n  "partyA": "PT. LegalEase Indonesia",\n  "partyB": "Client Name",\n  "effectiveDate": "2024-01-01"\n}',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setDraft('');
    try {
      const result = await generateIndonesianContractDraft(values);
      setDraft(result.contractDraft);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error generating draft',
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
            name="templateName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contract Template</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a template" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {templates.map((template) => (
                      <SelectItem key={template} value={template}>
                        {template}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="formData"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Form Data (JSON)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder='e.g., { "partyA": "...", "partyB": "..." }'
                    className="min-h-[150px] font-code"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Draft
          </Button>
        </form>
      </Form>
      {draft && (
        <Card className="mt-6 bg-secondary/50">
          <CardHeader>
            <CardTitle>Generated Draft</CardTitle>
            <CardDescription>Review the AI-generated contract draft below.</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap font-body text-sm p-4 bg-background rounded-md">{draft}</pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
