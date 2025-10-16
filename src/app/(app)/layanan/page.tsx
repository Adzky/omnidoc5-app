import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import { ArrowUpRight, FileText, ShieldCheck, BrainCircuit } from 'lucide-react';

const serviceCards = [
  {
    title: 'Generation',
    description: 'Buat draf kontrak untuk standar hukum Indonesia & Korea menggunakan kekuatan AI.',
    href: '/draft',
    icon: <FileText className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Validation',
    description: 'Validasi integritas dan keaslian dokumen dengan membandingkannya dengan versi asli.',
    href: '/authentication',
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Reasoning',
    description: 'Dapatkan analisis hukum yang didukung AI untuk mendukung pengambilan keputusan Anda.',
    href: '/reasoning',
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
  }
];

export default function ServicesPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Layanan</h1>
        <p className="text-muted-foreground">
          Pilih salah satu layanan AI kami untuk memulai.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {serviceCards.map((service) => (
          <Link href={service.href} key={service.title} className="block hover:no-underline">
            <Card className="hover:shadow-lg hover:border-primary/50 transition-all h-full">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
                <div className='space-y-1.5'>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </div>
                <div className="p-3 bg-primary/10 rounded-full">
                    {service.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm font-medium text-primary flex items-center gap-1">
                  Mulai Menggunakan {service.title} <ArrowUpRight className="h-4 w-4"/>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
