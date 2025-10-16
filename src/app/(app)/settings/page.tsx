import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pengaturan</h1>
        <p className="text-muted-foreground">
          Kelola pengaturan akun dan preferensi Anda.
        </p>
      </div>
      <Separator />
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <h3 className="text-lg font-medium">Profil</h3>
          <p className="text-sm text-muted-foreground">
            Beginilah cara orang lain akan melihat Anda di situs.
          </p>
        </div>
        <div className="md:col-span-2">
           <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-1">
                <Label htmlFor="name">Nama</Label>
                <Input id="name" defaultValue="omniDoc5 User" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input id="email" defaultValue="user@omnidoc5.com" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="language">Bahasa</Label>
                <Select defaultValue="id">
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="id">Bahasa Indonesia</SelectItem>
                    <SelectItem value="ko">한국어</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <Button>Simpan</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
       <Separator />
       <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <h3 className="text-lg font-medium text-destructive">Hapus Akun</h3>
          <p className="text-sm text-muted-foreground">
            Hapus akun Anda dan semua konten Anda secara permanen.
          </p>
        </div>
        <div className="md:col-span-2">
           <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Hapus Akun</CardTitle>
              <CardDescription>
                Tindakan ini tidak dapat dibatalkan. Harap yakin.
              </CardDescription>
            </CardHeader>
            <CardFooter className="border-t border-destructive/50 px-6 py-4">
              <Button variant="destructive">Hapus Akun Saya</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
