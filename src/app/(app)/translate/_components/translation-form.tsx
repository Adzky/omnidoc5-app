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
import { translateLegalDocument } from '@/ai/flows/translate-legal-document';
import { Loader2, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { MarkdownRenderer } from '@/components/markdown-renderer';

const formSchema = z.object({
  documentText: z.string().min(1, 'Document text is required.'),
  sourceLanguage: z.enum(['Indonesian', 'Korean']),
  targetLanguage: z.enum(['Indonesian', 'Korean']),
}).refine(data => data.sourceLanguage !== data.targetLanguage, {
  message: "Source and target languages must be different.",
  path: ["targetLanguage"],
});

export function TranslationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [translatedText, setTranslatedText] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      documentText: '',
      sourceLanguage: 'Indonesian',
      targetLanguage: 'Korean',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTranslatedText('');
    try {
      const result = await translateLegalDocument(values);
      setTranslatedText(result.translatedText);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error translating document',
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
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <FormField
              control={form.control}
              name="sourceLanguage"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Source Language</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue('targetLanguage', value === 'Indonesian' ? 'Korean' : 'Indonesian');
                      }}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Indonesian" />
                        </FormControl>
                        <FormLabel className="font-normal">Indonesian</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Korean" />
                        </FormControl>
                        <FormLabel className="font-normal">Korean</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center gap-2 text-muted-foreground">
                <ArrowRight className="h-5 w-5" />
                <p className="font-medium text-lg">{sourceLang === 'Indonesian' ? 'Korean' : 'Indonesian'}</p>
            </div>
          </div>
          
          <FormField
            control={form.control}
            name="documentText"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Document to Translate</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter the legal text you want to translate..."
                    className="min-h-[200px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Translate
          </Button>
        </form>
      </Form>
      {translatedText && (
        <Card className="mt-6 bg-secondary/50">
          <CardHeader>
            <CardTitle>Translated Document</CardTitle>
            <CardDescription>Review the AI-translated text below.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="p-4 bg-background rounded-md">
                <MarkdownRenderer content={translatedText} />
              </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}