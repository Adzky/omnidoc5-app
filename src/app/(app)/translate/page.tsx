'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TranslationForm } from './_components/translation-form';
import { ValidationForm } from './_components/validation-form';

export default function TranslatePage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Translation & Validation</h2>
      </div>
      <Tabs defaultValue="translate" className="space-y-4">
        <TabsList>
          <TabsTrigger value="translate">Translate Document</TabsTrigger>
          <TabsTrigger value="validate">Validate Translation</TabsTrigger>
        </TabsList>
        <TabsContent value="translate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Legal Translator</CardTitle>
              <CardDescription>Translate legal documents between Indonesian and Korean with contextual accuracy.</CardDescription>
            </CardHeader>
            <CardContent>
              <TranslationForm />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="validate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Translation Validation</CardTitle>
              <CardDescription>Ensure contextual accuracy and legal consistency in your translated documents.</CardDescription>
            </CardHeader>
            <CardContent>
              <ValidationForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
