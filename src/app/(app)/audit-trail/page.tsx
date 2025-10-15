import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { FileDown, ListFilter } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const mockAuditLog = [
  { event: "Draft Generated", document: "NDA-2024-07-15.docx", user: "Olivia Martin", ip: "192.168.1.1", timestamp: "2024-07-15 10:30 AM" },
  { event: "Translation Validated", document: "ServiceAgreement_ID-KR.docx", user: "Jackson Lee", ip: "203.0.113.25", timestamp: "2024-07-15 10:05 AM" },
  { event: "Template Updated", document: "Employment Contract", user: "Isabella Nguyen", ip: "198.51.100.3", timestamp: "2024-07-15 09:15 AM" },
  { event: "Reasoning Queried", document: "Case #1234 analysis", user: "William Kim", ip: "192.0.2.14", timestamp: "2024-07-15 08:00 AM" },
  { event: "Draft Generated", document: "Lease_Agreement_KR.docx", user: "Sofia Davis", ip: "192.168.1.5", timestamp: "2024-07-15 06:20 AM" },
  { event: "User Login", document: "N/A", user: "Olivia Martin", ip: "192.168.1.1", timestamp: "2024-07-15 05:00 AM" },
  { event: "Authentication Failed", document: "unsigned_contract.pdf", user: "System", ip: "203.0.113.40", timestamp: "2024-07-14 04:30 PM" },
];

export default function AuditTrailPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Audit Trail</h2>
          <p className="text-muted-foreground">
            A detailed log of all activities for compliance and accountability.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-7 gap-1">
                <ListFilter className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Filter
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filter by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked>
                Event Type
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>User</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" variant="outline" className="h-7 gap-1">
            <FileDown className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
        </div>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Document / Subject</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAuditLog.map((log) => (
                <TableRow key={log.timestamp + log.user}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={`https://picsum.photos/seed/${log.user.split(' ').join('')}/40/40`} alt={log.user} data-ai-hint="professional headshot" />
                        <AvatarFallback>{log.user.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{log.user}</span>
                    </div>
                  </TableCell>
                  <TableCell>{log.event}</TableCell>
                  <TableCell className="font-mono text-xs">{log.document}</TableCell>
                  <TableCell>{log.ip}</TableCell>
                  <TableCell>{log.timestamp}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
