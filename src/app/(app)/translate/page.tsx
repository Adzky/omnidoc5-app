'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { TranslationForm } from './_components/translation-form';
import { ValidationForm } from './_components/validation-form';
import { Languages, ShieldAlert } from 'lucide-react';

export default function TranslatePage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">
          Translate & Validate
        </h2>
      </div>
      <Tabs defaultValue="translate" className="space-y-4">
        <TabsList>
          <TabsTrigger value="translate">
            <Languages className="mr-2 h-4 w-4" />
            Translate
          </TabsTrigger>
          <TabsTrigger value="validate">
            <ShieldAlert className="mr-2 h-4 w-4" />
            Validate
          </TabsTrigger>
        </TabsList>
        <TabsContent value="translate">
          <Card>
            <CardHeader>
              <CardTitle>Legal Document Translation</CardTitle>
              <CardDescription>
                Translate legal documents between Indonesian and Korean with
                contextual accuracy.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TranslationForm />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="validate">
          <Card>
            <CardHeader>
              <CardTitle>Translation Validation</CardTitle>
              <CardDescription>
                Verify the accuracy and consistency of a translated legal text
                against the original source.
              </CardDescription>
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
