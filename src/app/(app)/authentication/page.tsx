'use client';

import { useState, useRef, type DragEvent } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UploadCloud, FileCheck2, ShieldCheck, File as FileIcon, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AuthenticationPage() {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) { // 10MB limit
        toast({
          title: "File is too large",
          description: "Please upload a file smaller than 10MB.",
          variant: "destructive",
        });
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleDivClick = () => {
    fileInputRef.current?.click();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleValidate = () => {
    if (!file) return;
    // Placeholder for actual validation logic
    toast({
      title: "Validation In Progress",
      description: `Simulating validation for ${file.name}...`,
    });
  };

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Document Authentication</h2>
          <p className="text-muted-foreground">
            Validate the authenticity and integrity of your legal documents.
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upload for Validation</CardTitle>
            <CardDescription>
              Upload a document to verify its digital signature and check its integrity.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
              className="hidden"
              accept=".pdf,.docx"
            />
            {file ? (
              <div className="flex items-center justify-between w-full p-4 border-2 border-dashed rounded-lg">
                <div className="flex items-center gap-2">
                  <FileIcon className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium truncate">{file.name}</span>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setFile(null)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div
                className="flex flex-col items-center justify-center w-full p-10 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={handleDivClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragEnter={handleDragOver}
              >
                <UploadCloud className="w-12 h-12 text-muted-foreground" />
                <p className="mt-4 text-sm text-muted-foreground">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">PDF, DOCX (max. 10MB)</p>
              </div>
            )}
            <Button className="w-full" onClick={handleValidate} disabled={!file}>
              Validate Document
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-md">
                <FileCheck2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Digital Signature Verification</h3>
                <p className="text-sm text-muted-foreground">
                  We check for a valid digital signature embedded in the document to confirm the signer's identity and that the document hasn't been altered.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-md">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Integrity Check</h3>
                <p className="text-sm text-muted-foreground">
                  A unique hash of the document is compared against a secure record, providing an immutable proof of its authenticity and timestamp.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}