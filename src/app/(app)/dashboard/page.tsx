

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import { ArrowUpRight, FileText, ShieldCheck, BrainCircuit } from 'lucide-react';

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
    </div>
  );
}
