
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { DataTable } from "@/components/DataTable"
import { FormDialog } from "@/components/FormDialog"
import { insertNotesSchema, type InsertNotes, type Notes } from "@shared/schema"
import { exportToExcel } from "@/lib/exportUtils"
import { useToast } from "@/hooks/use-toast"
import { Search } from "lucide-react"

export default function NotesPage() {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  
  // Fetch notes from backend
  const { data: notes = [], isLoading, error } = useQuery({
    queryKey: ['notes'],
    queryFn: async (): Promise<Notes[]> => {
      const response = await fetch('/api/notes')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  // Filter notes based on search term
  const filteredNotes = notes.filter(note => 
    note.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.date?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Notes | null>(null)

  const form = useForm<InsertNotes>({
    resolver: zodResolver(insertNotesSchema),
    defaultValues: {
      date: "",
      subject: "",
      content: "",
    },
  })

  // Create note mutation
  const createNoteMutation = useMutation({
    mutationFn: async (data: InsertNotes): Promise<Notes> => {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] })
      toast({ title: "یادداشت با موفقیت اضافه شد" })
      form.reset()
      setIsDialogOpen(false)
    },
    onError: () => {
      toast({ title: "خطا در اضافه کردن یادداشت", variant: "destructive" })
    }
  })

  // Update note mutation
  const updateNoteMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertNotes> }): Promise<Notes> => {
      const response = await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] })
      toast({ title: "یادداشت با موفقیت ویرایش شد" })
      form.reset()
      setIsDialogOpen(false)
      setEditingItem(null)
    },
    onError: () => {
      toast({ title: "خطا در ویرایش یادداشت", variant: "destructive" })
    }
  })

  // Delete note mutation
  const deleteNoteMutation = useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/notes/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] })
      toast({ title: "یادداشت با موفقیت حذف شد" })
    },
    onError: () => {
      toast({ title: "خطا در حذف یادداشت", variant: "destructive" })
    }
  })

  const onSubmit = (data: InsertNotes) => {
    if (editingItem) {
      updateNoteMutation.mutate({ id: editingItem.id, data })
    } else {
      createNoteMutation.mutate(data)
    }
  }

  const handleEdit = (item: Notes) => {
    setEditingItem(item)
    form.reset({
      date: item.date || "",
      subject: item.subject || "",
      content: item.content || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (item: Notes) => {
    if (confirm(`آیا مطمئن هستید که می‌خواهید یادداشت "${item.subject}" را حذف کنید؟`)) {
      deleteNoteMutation.mutate(item.id)
    }
  }

  const handleExport = () => {
    const exportData = filteredNotes.map((item, index) => ({
      "شماره": index + 1,
      "تاریخ": item.date,
      "موضوع": item.subject,
      "محتوا": item.content || "-",
    }))
    
    exportToExcel(exportData, "notes", "یادداشت‌ها")
  }

  const columns = [
    { key: "date", title: "تاریخ" },
    { key: "subject", title: "موضوع مهم" },
    { key: "content", title: "محتوا" },
  ]

  if (error) {
    return (
      <div className="p-6 space-y-6">
        <div className="text-center text-red-600">
          خطا در بارگذاری یادداشت‌ها. لطفاً دوباره تلاش کنید.
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">یادداشت‌ها</h1>
        <p className="text-muted-foreground">
          مدیریت یادداشت‌ها و موضوعات مهم
        </p>
      </div>

      {/* Search Box */}
      <div className="flex items-center gap-2 w-full max-w-md">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="جستجو بر اساس موضوع، محتوا یا تاریخ..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
      </div>

      <DataTable
        title={`فهرست یادداشت‌ها (${filteredNotes.length})`}
        data={filteredNotes}
        columns={columns}
        loading={isLoading}
        onAdd={() => {
          setEditingItem(null)
          form.reset()
          setIsDialogOpen(true)
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onExport={handleExport}
      />

      <FormDialog
        title={editingItem ? "ویرایش یادداشت" : "افزودن یادداشت جدید"}
        trigger={<div />}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تاریخ *</FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      placeholder="1404/06/25"
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>موضوع مهم *</FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      placeholder="موضوع یادداشت"
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>محتوا</FormLabel>
                  <FormControl>
                    <Textarea 
                      {...field} 
                      placeholder="محتوای یادداشت..."
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-2 justify-end">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)}
              >
                لغو
              </Button>
              <Button 
                type="submit"
                disabled={createNoteMutation.isPending || updateNoteMutation.isPending}
              >
                {editingItem ? "ویرایش" : "افزودن"}
              </Button>
            </div>
          </form>
        </Form>
      </FormDialog>
    </div>
  )
}
