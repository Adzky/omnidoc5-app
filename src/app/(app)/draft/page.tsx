import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { IndonesianDraftForm } from './_components/indonesian-draft-form';
import { KoreanDraftForm } from './_components/korean-draft-form';

export default function DraftPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Draft Generation</h2>
      </div>
      <Tabs defaultValue="indonesia" className="space-y-4">
        <TabsList>
          <TabsTrigger value="indonesia">Indonesia</TabsTrigger>
          <TabsTrigger value="korea">Korea</TabsTrigger>
        </TabsList>
        <TabsContent value="indonesia" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Indonesian Contract Draft</CardTitle>
              <CardDescription>Generate a contract draft based on Indonesian legal standards.</CardDescription>
            </CardHeader>
            <CardContent>
              <IndonesianDraftForm />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="korea" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Korean Contract Draft</CardTitle>
              <CardDescription>Generate a contract draft based on Korean legal standards.</CardDescription>
            </CardHeader>
            <CardContent>
              <KoreanDraftForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
