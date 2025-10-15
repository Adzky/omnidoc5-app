'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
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
import { generateIndonesianContractDraft } from '@/ai/flows/generate-indonesian-contract-draft';
import { translateLegalDocument } from '@/ai/flows/translate-legal-document';
import { Loader2, Languages, FileDown } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { MarkdownRenderer } from '@/components/markdown-renderer';

const formSchema = z.object({
  contractDetails: z.string().min(1, 'Contract details are required.'),
});

export function IndonesianDraftForm() {
  const [isDraftLoading, setIsDraftLoading] = useState(false);
  const [isTranslationLoading, setIsTranslationLoading] = useState(false);
  const [draft, setDraft] = useState('');
  const [translatedDraft, setTranslatedDraft] = useState('');
  const draftContentRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contractDetails: 'Buatkan draf Perjanjian Kerahasiaan (NDA) antara PT Inovasi Digital dan Hanseo Tech. PT Inovasi Digital akan membagikan informasi rahasia mengenai teknologi AI baru mereka. Perjanjian ini berlaku selama 5 tahun dan diatur oleh hukum Indonesia.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsDraftLoading(true);
    setDraft('');
    setTranslatedDraft('');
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
      setIsDraftLoading(false);
    }
  }

  async function handleTranslate() {
    if (!draft) return;
    setIsTranslationLoading(true);
    setTranslatedDraft('');
    try {
      const result = await translateLegalDocument({
        documentText: draft,
        sourceLanguage: 'Indonesian',
        targetLanguage: 'Korean',
      });
      setTranslatedDraft(result.translatedText);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error translating draft',
        description: 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsTranslationLoading(false);
    }
  }

  const handleDownloadPdf = async () => {
    const content = draftContentRef.current;
    if (!content) return;

    try {
      const canvas = await html2canvas(content, {
        scale: 2,
        backgroundColor: null,
        scrollY: -window.scrollY,
        windowWidth: content.scrollWidth,
        windowHeight: content.scrollHeight
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = imgWidth / imgHeight;
      
      let contentWidth = pdfWidth - 20; // with margin
      let contentHeight = contentWidth / ratio;
      
      let heightLeft = contentHeight;
      let position = 10; // top margin

      pdf.addImage(imgData, 'PNG', 10, position, contentWidth, contentHeight);
      heightLeft -= (pdfHeight - 20);

      while (heightLeft > 0) {
        position = - (contentHeight - heightLeft - 10);
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, contentWidth, contentHeight);
        heightLeft -= (pdfHeight - 20);
      }
      
      pdf.save('contract-draft-indonesian.pdf');

    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: 'Error generating PDF',
        description: 'Could not download the draft as a PDF. Please try again.',
        variant: 'destructive',
      });
    }
  };


  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="contractDetails"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contract Script</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe the contract you want to create. For example: 'Buatkan perjanjian kerjasama antara PT Abadi dan CV Jaya untuk proyek pembangunan gedung...'"
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isDraftLoading}>
            {isDraftLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Draft
          </Button>
        </form>
      </Form>
      {draft && (
        <Card className="mt-6 bg-secondary/50">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Generated Draft (Indonesian)</CardTitle>
                <CardDescription>Review the AI-generated contract draft below.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button onClick={handleTranslate} disabled={isTranslationLoading} variant="outline">
                  {isTranslationLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Languages className="mr-2 h-4 w-4" />
                  )}
                  Translate to Korean
                </Button>
                <Button onClick={handleDownloadPdf} variant="outline">
                  <FileDown className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div ref={draftContentRef} className="p-4 bg-background rounded-md">
              <MarkdownRenderer content={draft} />
            </div>
          </CardContent>
        </Card>
      )}
      {translatedDraft && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Translated Draft (Korean)</CardTitle>
            <CardDescription>This is the translation of the above Indonesian draft.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-background rounded-md">
              <MarkdownRenderer content={translatedDraft} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
