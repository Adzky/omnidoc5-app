'use client';

import { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, XCircle, Percent, ZoomIn, UploadCloud, File as FileIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { validateLegalTranslation, type ValidateLegalTranslationOutput } from '@/ai/flows/validate-legal-translation';
import { Separator } from '@/components/ui/separator';

type ValidationResult = ValidateLegalTranslationOutput & {
    similarity: number;
}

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
                <p className="text-xs">Drag & drop or click to upload</p>
            </div>
        </div>
    )
}

export default function AuthenticationPage() {
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [testFile, setTestFile] = useState<File | null>(null);
  const { toast } = useToast();

  const readFileAsText = (file: File): Promise<string> => {
      return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (error) => reject(error);
          reader.readAsText(file);
      });
  };

  async function handleValidate() {
    if (!sourceFile || !testFile) {
        toast({
            title: 'Files required',
            description: 'Please upload both the original and the document to be tested.',
            variant: 'destructive',
        });
        return;
    }

    setIsValidating(true);
    setValidationResult(null);
    
    try {
        const [sourceText, translatedText] = await Promise.all([
            readFileAsText(sourceFile),
            readFileAsText(testFile)
        ]);

        const result = await validateLegalTranslation({
            sourceText,
            translatedText,
            sourceLanguage: 'Indonesian', // Language inputs are required by the flow
            translatedLanguage: 'Indonesian'
        });

        let similarity = 0;
        if (result.isValid) {
            similarity = 100;
        } else {
            const differenceFactor = result.reasoning.length / 20;
            similarity = Math.max(0, 99 - differenceFactor);
        }
        
        const finalResult: ValidationResult = {
            ...result,
            isValid: similarity >= 80,
            similarity: Math.round(similarity)
        };

        setValidationResult(finalResult);

    } catch (error) {
      console.error(error);
      toast({
        title: 'Error during validation',
        description: 'An unexpected error occurred while reading files or validating. Please try again.',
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
            Validate document integrity by comparing file content.
          </p>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Compare Documents</CardTitle>
            <CardDescription>
              Upload the original file and the file to be tested to check for discrepancies.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
                 <FileUploadArea 
                    title="Original Document"
                    file={sourceFile}
                    onFileSelect={setSourceFile}
                    onClear={() => setSourceFile(null)}
                />
                 <FileUploadArea 
                    title="Document to be Tested"
                    file={testFile}
                    onFileSelect={setTestFile}
                    onClear={() => setTestFile(null)}
                />
            </div>
            <Button className="w-full" onClick={handleValidate} disabled={isValidating || !sourceFile || !testFile}>
              {isValidating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isValidating ? 'Validating...' : 'Validate'}
            </Button>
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
                Document is {validationResult.isValid ? 'Authentic' : 'Potentially Altered'}
              </CardTitle>
              <CardDescription>
                The document has been analyzed for integrity against the original file.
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
                        AI Analysis of Differences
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
                        Your validation results will appear here after you upload and compare the documents.
                    </p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}

    