
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowUpRight, FileText, Languages, BrainCircuit, FolderKanban, ShieldCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const featureCards = [
  {
    title: 'Generation',
    description: 'Generate contracts for Indonesia & Korea.',
    href: '/draft',
    icon: <FileText className="w-6 h-6 text-muted-foreground" />,
  },
  {
    title: 'Validation',
    description: 'Validate document integrity.',
    href: '/authentication',
    icon: <ShieldCheck className="w-6 h-6 text-muted-foreground" />,
  },
  {
    title: 'Reasoning Assistant',
    description: 'Get AI-powered legal analysis.',
    href: '/reasoning',
icon: <BrainCircuit className="w-6 h-6 text-muted-foreground" />,
  },
  {
    title: 'Documents',
    description: 'Manage your contract drafts & templates.',
    href: '/templates',
    icon: <FolderKanban className="w-6 h-6 text-muted-foreground" />,
  },
];

export default function DashboardPage() {
  return (
    <>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Selamat Datang di omniDoc5</h1>
        <p className="text-muted-foreground">
          omniDoc5 adalah solusi legal-tech berbasis AI yang dirancang untuk merevolusi cara para profesional hukum di Indonesia dan Korea Selatan mengelola dokumen. Kami menyediakan serangkaian alat canggih untuk pembuatan, validasi, dan analisis dokumen hukum.
        </p>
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
                Pergi ke {feature.title} <ArrowUpRight className="h-4 w-4"/>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Aktivitas Terkini</CardTitle>
            <CardDescription>
              Anda telah membuat 5 dokumen bulan ini.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivities />
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
            <CardDescription>Mulai tugas baru dengan satu klik.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Button asChild><Link href="/draft">Draf Baru (Indonesia)</Link></Button>
            <Button asChild variant="secondary"><Link href="/draft">Draf Baru (Korea)</Link></Button>
            <Button asChild variant="secondary"><Link href="/authentication">Validasi Dokumen</Link></Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function RecentActivities() {
  const activities = [
    { user: "Olivia Martin", action: "membuat draf baru", doc: "NDA-2024-07-15.docx", time: "5 menit lalu" },
    { user: "Jackson Lee", action: "memvalidasi terjemahan", doc: "ServiceAgreement_ID-KR.docx", time: "30 menit lalu" },
    { user: "Isabella Nguyen", action: "memperbarui template", doc: "Employment Contract", time: "1 jam lalu" },
    { user: "William Kim", action: "menggunakan Reasoning Assistant", doc: "Case #1234 analysis", time: "2 jam lalu" },
    { user: "Sofia Davis", action: "membuat draf baru", doc: "Lease_Agreement_KR.docx", time: "4 jam lalu" },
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
