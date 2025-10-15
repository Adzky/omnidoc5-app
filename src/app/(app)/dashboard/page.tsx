import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowUpRight, FileText, Languages, BrainCircuit, FileJson2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const featureCards = [
  {
    title: 'Draft Generation',
    description: 'Generate contracts for Indonesia & Korea.',
    href: '/draft',
    icon: <FileText className="w-6 h-6 text-muted-foreground" />,
  },
  {
    title: 'Translation',
    description: 'Translate & validate legal documents.',
    href: '/translate',
    icon: <Languages className="w-6 h-6 text-muted-foreground" />,
  },
  {
    title: 'Reasoning Assistant',
    description: 'Get AI-powered legal analysis.',
    href: '/reasoning',
    icon: <BrainCircuit className="w-6 h-6 text-muted-foreground" />,
  },
  {
    title: 'Template Management',
    description: 'Create and manage contract templates.',
    href: '/templates',
    icon: <FileJson2 className="w-6 h-6 text-muted-foreground" />,
  },
];

export default function DashboardPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back,</h1>
          <p className="text-muted-foreground">Here's a summary of your legal workspace.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="hover:shadow-md transition-shadow">
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{feature.title}</CardTitle>
              {feature.icon}
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">{feature.description}</div>
               <Link href={feature.href} className="text-xs text-muted-foreground mt-1 flex items-center gap-1 hover:text-primary transition-colors">
                Go to {feature.title} <ArrowUpRight className="h-4 w-4"/>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              You have generated 5 documents this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivities />
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Start a new task with a single click.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Button asChild><Link href="/draft">New Indonesian Draft</Link></Button>
            <Button asChild variant="secondary"><Link href="/draft">New Korean Draft</Link></Button>
            <Button asChild variant="secondary"><Link href="/translate">Translate Document</Link></Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function RecentActivities() {
  const activities = [
    { user: "Olivia Martin", action: "generated a new draft", doc: "NDA-2024-07-15.docx", time: "5 minutes ago" },
    { user: "Jackson Lee", action: "validated a translation", doc: "ServiceAgreement_ID-KR.docx", time: "30 minutes ago" },
    { user: "Isabella Nguyen", action: "updated a template", doc: "Employment Contract", time: "1 hour ago" },
    { user: "William Kim", action: "used Reasoning Assistant", doc: "Case #1234 analysis", time: "2 hours ago" },
    { user: "Sofia Davis", action: "generated a new draft", doc: "Lease_Agreement_KR.docx", time: "4 hours ago" },
  ];

  return (
    <div className="space-y-8">
      {activities.map((activity, index) => (
        <div key={index} className="flex items-center">
          <Avatar className="h-9 w-9">
            <AvatarImage src={`https://picsum.photos/seed/${activity.user.split(' ').join('')}/40/40`} alt="Avatar" data-ai-hint="professional headshot" />
            <AvatarFallback>{activity.user.substring(0,2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{activity.user} {activity.action}: <span className="font-semibold text-primary">{activity.doc}</span></p>
            <p className="text-sm text-muted-foreground">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
