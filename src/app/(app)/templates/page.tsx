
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
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, PlusCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const mockTemplates = [
  { name: "Non-Disclosure Agreement", type: "Indonesia", version: "2.1", lastUpdated: "2024-07-10", status: "Active" },
  { name: "Service Agreement", type: "Indonesia", version: "1.5", lastUpdated: "2024-06-25", status: "Active" },
  { name: "Employment Contract", type: "Indonesia", version: "3.0", lastUpdated: "2024-07-15", status: "Active" },
  { name: "Software Licensing Agreement", type: "Korea", version: "1.2", lastUpdated: "2024-05-20", status: "Active" },
  { name: "Partnership Agreement", type: "Korea", version: "1.0", lastUpdated: "2024-04-11", status: "Review" },
  { name: "Lease Agreement", type: "Korea", version: "2.3", lastUpdated: "2024-07-01", status: "Active" },
  { name: "Independent Contractor Agreement", type: "General", version: "1.0", lastUpdated: "2023-11-05", status: "Archived" },
];

const mockDocuments = [
    { name: "NDA-2024-07-15.docx", category: "Drafts", lastUpdated: "2024-07-15", status: "In Progress" },
    { name: "ServiceAgreement_ID-KR.docx", category: "Translations", lastUpdated: "2024-07-15", status: "Validated" },
    { name: "Lease_Agreement_KR.docx", category: "Drafts", lastUpdated: "2024-07-15", status: "Completed" },
    { name: "Case #1234 analysis", category: "Reasoning", lastUpdated: "2024-07-15", status: "Completed" },
];

export default function DocumentsPage() {
  return (
    <div className="flex-1 space-y-4">
       <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Documents</h2>
          <p className="text-muted-foreground">
            Manage your saved documents and contract templates.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Document
          </Button>
        </div>
      </div>
       <Tabs defaultValue="documents" className="space-y-4">
        <TabsList>
          <TabsTrigger value="documents">My Documents</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>
        <TabsContent value="documents" className="space-y-4">
            <Card>
                <CardHeader>
                <CardTitle>My Documents</CardTitle>
                <CardDescription>A list of all your saved documents.</CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Document Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>
                        <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {mockDocuments.map((doc) => (
                        <TableRow key={doc.name}>
                        <TableCell className="font-medium">{doc.name}</TableCell>
                        <TableCell>
                            <Badge variant="outline">{doc.category}</Badge>
                        </TableCell>
                        <TableCell>{doc.lastUpdated}</TableCell>
                        <TableCell>
                            <Badge variant={doc.status === 'Completed' || doc.status === 'Validated' ? 'default' : 'secondary'}>{doc.status}</Badge>
                        </TableCell>
                        <TableCell>
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem>View</DropdownMenuItem>
                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="templates" className="space-y-4">
            <Card>
                <CardHeader>
                <CardTitle>Contract Templates</CardTitle>
                <CardDescription>A list of all available contract templates in the system.</CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Template Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Version</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>
                        <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {mockTemplates.map((template) => (
                        <TableRow key={template.name}>
                        <TableCell className="font-medium">{template.name}</TableCell>
                        <TableCell>
                            <Badge variant={template.type === 'Indonesia' ? 'default' : 'secondary'}>{template.type}</Badge>
                        </TableCell>
                        <TableCell>{template.version}</TableCell>
                        <TableCell>{template.lastUpdated}</TableCell>
                        <TableCell>
                            <Badge variant={template.status === 'Active' ? 'outline' : 'destructive'}>{template.status}</Badge>
                        </TableCell>
                        <TableCell>
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
