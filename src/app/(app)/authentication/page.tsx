import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileCheck2, ShieldCheck } from "lucide-react";

export default function AuthenticationPage() {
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
              Upload a document to verify its digital signature and check its integrity on the blockchain.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center justify-center w-full p-10 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
              <UploadCloud className="w-12 h-12 text-muted-foreground" />
              <p className="mt-4 text-sm text-muted-foreground">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">PDF, DOCX (max. 10MB)</p>
            </div>
            <Button className="w-full">Validate Document</Button>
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
                <h3 className="font-semibold">Blockchain Integrity Check</h3>
                <p className="text-sm text-muted-foreground">
                  A unique hash of the document is compared against a record on our secure blockchain ledger, providing an immutable proof of its authenticity and timestamp.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
