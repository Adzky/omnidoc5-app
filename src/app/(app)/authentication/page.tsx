'use client';

import { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, XCircle, ZoomIn, UploadCloud, File as FileIcon, BadgeHelp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { validateLegalTranslation, type ValidateLegalTranslationOutput } from '@/ai/flows/validate-legal-translation';
import { Separator } from '@/components/ui/separator';
import { MarkdownRenderer } from '@/components/markdown-renderer';
import { DiffViewer } from './_components/diff-viewer';

import * as pdfjs from 'pdfjs-dist';
import mammoth from 'mammoth';

// pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

const FileUploadArea = ({ 
    title,
    file, 
    onFileSelect,
    onClear,
}: { 
    title: string;
    file: File | null;
    onFileSelect: (file: File) => void;
    onClear: () => void;
}) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileSelect(e.target.files[0]);
        }
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFileSelect(e.dataTransfer.files[0]);
            e.dataTransfer.clearData();
        }
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    if (file) {
        return (
            <div className="p-4 border rounded-lg bg-muted/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <FileIcon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{file.name}</span>
                </div>
                <Button variant="ghost" size="icon" onClick={onClear} className="w-6 h-6">
                    <XCircle className="w-4 h-4 text-muted-foreground" />
                </Button>
            </div>
        );
    }
    
    return (
         <div 
            className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-primary hover:bg-muted/50 transition-colors"
            onClick={() => inputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
        >
            <input type="file" ref={inputRef} onChange={handleFileChange} className="hidden" accept=".txt,.md,.pdf,.doc,.docx" />
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <UploadCloud className="w-8 h-8" />
                <span className="font-semibold">{title}</span>
                <p className="text-xs">Drag & drop atau klik untuk mengunggah</p>
            </div>
        </div>
    )
}

export default function AuthenticationPage() {
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidateLegalTranslationOutput | null>(null);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [testFile, setTestFile] = useState<File | null>(null);
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const { toast } = useToast();

  const readFileAsText = async (file: File): Promise<string> => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    
    if (extension === 'pdf') {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument(arrayBuffer).promise;
        let text = '';
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            text += content.items.map(item => (item as any).str).join(' ');
        }
        return text;
    } else if (extension === 'docx') {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        return result.value;
    } else { // txt, md, etc.
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
            reader.readAsText(file);
        });
    }
  };

  async function handleValidate() {
    if (!sourceFile || !testFile) {
        toast({
            title: 'File dibutuhkan',
            description: 'Silakan unggah dokumen asli dan dokumen yang akan diuji.',
            variant: 'destructive',
        });
        return;
    }

    setIsValidating(true);
    setValidationResult(null);
    
    try {
        const [readSourceText, readTranslatedText] = await Promise.all([
            readFileAsText(sourceFile),
            readFileAsText(testFile)
        ]);

        setSourceText(readSourceText);
        setTranslatedText(readTranslatedText);

        // The AI flow is smart enough to do a comparison even if languages are the same.
        const result = await validateLegalTranslation({
            sourceText: readSourceText,
            translatedText: readTranslatedText,
            sourceLanguage: 'Indonesian', // These are required by the flow but the core logic is language-agnostic comparison
            translatedLanguage: 'Indonesian'
        });

        setValidationResult(result);

    } catch (error) {
      console.error(error);
      toast({
        title: 'Error saat validasi',
        description: 'Terjadi kesalahan tak terduga saat membaca file atau validasi. Silakan coba lagi.',
        variant: 'destructive',
      });
    } finally {
      setIsValidating(false);
    }
  }

  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Document Authentication</h1>
          <p className="text-muted-foreground">
            Validasi integritas dokumen dengan membandingkan file asli dengan versi uji.
          </p>
      </div>

      <Card>
          <CardHeader>
            <CardTitle>Bandingkan Dokumen</CardTitle>
            <CardDescription>
              Unggah file asli dan file yang akan diuji untuk memeriksa perbedaan.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
                 <FileUploadArea 
                    title="Dokumen Asli"
                    file={sourceFile}
                    onFileSelect={setSourceFile}
                    onClear={() => setSourceFile(null)}
                />
                 <FileUploadArea 
                    title="Dokumen untuk Diuji"
                    file={testFile}
                    onFileSelect={setTestFile}
                    onClear={() => setTestFile(null)}
                />
            </div>
            <Button className="w-full" onClick={handleValidate} disabled={isValidating || !sourceFile || !testFile}>
              {isValidating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isValidating ? 'Memvalidasi...' : 'Validasi'}
            </Button>
          </CardContent>
        </Card>
        
        {isValidating && (
             <Card className="bg-secondary/50 flex flex-col items-center justify-center text-center p-6 min-h-[300px]">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <CardHeader className='p-2 pb-0'>
                    <CardTitle>Menganalisis Dokumen...</CardTitle>
                </CardHeader>
                <CardContent className='p-2 pt-1'>
                    <p className="text-sm text-muted-foreground">
                        AI sedang membandingkan dokumen Anda. Mohon tunggu sebentar.
                    </p>
                </CardContent>
            </Card>
        )}

        {validationResult && (
           <Card className={validationResult.isValid ? 'border-green-500' : 'border-destructive'}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {validationResult.isValid ? (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                ) : (
                  <XCircle className="w-6 h-6 text-destructive" />
                )}
                Dokumen {validationResult.isValid ? 'Asli' : 'Berpotensi Diubah'}
              </CardTitle>
              <CardDescription>
                AI telah menganalisis integritas dokumen terhadap file asli. Berikut hasilnya.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                        <ZoomIn className='w-5 h-5 text-muted-foreground' />
                        Ringkasan Analisis AI
                    </h3>
                    <div className="text-sm text-muted-foreground p-4 bg-background rounded-md border">
                        <MarkdownRenderer content={validationResult.reasoning} />
                    </div>
                </div>
                <Separator />
                <div>
                     <h3 className="font-semibold mb-2">Perbandingan Berdampingan</h3>
                     <DiffViewer sourceText={sourceText} translatedText={translatedText} />
                </div>
            </CardContent>
          </Card>
        )}

        {!isValidating && !validationResult && (
             <Card className="bg-secondary/50 flex flex-col items-center justify-center text-center p-6 min-h-[300px]">
                <div className="rounded-full bg-primary/10 p-3">
                  <BadgeHelp className="w-8 h-8 text-primary" />
                </div>
                <CardHeader className='p-2 pb-0'>
                    <CardTitle>Menunggu Validasi</CardTitle>
                </CardHeader>
                <CardContent className='p-2 pt-1'>
                    <p className="text-sm text-muted-foreground">
                        Hasil perbandingan dokumen Anda akan muncul di sini.
                    </p>
                </CardContent>
            </Card>
        )}
    </div>
  );
}
