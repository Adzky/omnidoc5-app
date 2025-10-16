
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import { ArrowUpRight, FileText, ShieldCheck, BrainCircuit, History, Bolt } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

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
    title: 'Reasoning',
    description: 'AI-powered legal analysis.',
    href: '/reasoning',
    icon: <BrainCircuit className="w-6 h-6 text-muted-foreground" />,
  },
];

const mockRecentActivity = [
  { event: "Draft Generated", document: "NDA-2024-07-15.docx", user: "Olivia Martin", timestamp: "2 hours ago" },
  { event: "Translation Validated", document: "ServiceAgreement_ID-KR.docx", user: "Jackson Lee", timestamp: "5 hours ago" },
  { event: "Reasoning Queried", document: "Case #1234 analysis", user: "William Kim", timestamp: "Yesterday" },
  { event: "User Login", document: "N/A", user: "Sofia Davis", timestamp: "Yesterday" },
];


export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Selamat Datang di omniDoc5</h1>
        <p className="text-muted-foreground max-w-4xl">
          omniDoc5 adalah solusi legal-tech berbasis AI yang dirancang untuk merevolusi cara para profesional hukum di Indonesia dan Korea Selatan mengelola dokumen. Kami menyediakan serangkaian alat canggih untuk pembuatan, validasi, dan analisis dokumen hukum.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="hover:shadow-md transition-shadow">
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
              {feature.icon}
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{feature.description}</p>
               <Link href={feature.href} className="text-sm font-medium text-primary flex items-center gap-1 hover:underline">
                Pergi ke {feature.title} <ArrowUpRight className="h-4 w-4"/>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Aktivitas Terkini
            </CardTitle>
            <CardDescription>
              Lihat aktivitas terbaru yang terjadi di platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pengguna</TableHead>
                  <TableHead>Aktivitas</TableHead>
                  <TableHead>Waktu</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockRecentActivity.map((activity, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={`https://picsum.photos/seed/${activity.user.split(' ').join('')}/40/40`} alt={activity.user} data-ai-hint="professional headshot" />
                          <AvatarFallback>{activity.user.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <span>{activity.user}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                        <div className='font-medium'>{activity.event}</div>
                        <div className='text-xs text-muted-foreground font-mono'>{activity.document}</div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{activity.timestamp}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                 <CardTitle className="flex items-center gap-2">
                    <Bolt className="w-5 h-5" />
                    Aksi Cepat
                </CardTitle>
                <CardDescription>
                Mulai tugas umum dengan satu klik.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col space-y-2">
                 <Button asChild variant="outline">
                    <Link href="/draft">
                        <FileText className="mr-2" /> Buat Draf Baru
                    </Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/authentication">
                        <ShieldCheck className="mr-2" /> Validasi Dokumen
                    </Link>
                </Button>
                 <Button asChild variant="outline">
                    <Link href="/reasoning">
                        <BrainCircuit className="mr-2" /> Mulai Analisis AI
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
