
import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Download, Printer, FileText, Calendar } from "lucide-react";

interface DistributionRecord {
  id: string;
  distributionDate: string;
  distributionTitle: string;
  shareholderName: string;
  sharePercentage: string;
  totalRevenueUSD?: string;
  totalRevenueAFN?: string;
  totalExpenseUSD?: string;
  totalExpenseAFN?: string;
  finalAmountUSD?: string;
  finalAmountAFN?: string;
  createdAt: string;
}

export default function DistributionHistory() {
  const queryClient = useQueryClient();

  // Fetch distribution history
  const { data: history = [], isLoading } = useQuery({
    queryKey: ["revenue-distribution-history"],
    queryFn: async (): Promise<DistributionRecord[]> => {
      const response = await fetch("/api/revenue-distribution-history");
      if (!response.ok) {
        throw new Error("Failed to fetch distribution history");
      }
      return response.json();
    },
  });

  // Delete distribution record
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/revenue-distribution-history/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete distribution record");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["revenue-distribution-history"] });
    },
  });

  const columns = [
    {
      key: "distributionDate",
      title: "تاریخ تقسیم",
    },
    {
      key: "distributionTitle", 
      title: "عنوان دوره",
    },
    {
      key: "shareholderName",
      title: "نام سهم‌دار",
    },
    {
      key: "sharePercentage",
      title: "درصد سهم",
      render: (value: string) => `${value}%`,
    },
    {
      key: "totalRevenueUSD",
      title: "عواید دالری",
      render: (value: string) => {
        return value ? `$${parseFloat(value).toLocaleString()}` : "-";
      },
    },
    {
      key: "totalRevenueAFN", 
      title: "عواید افغانی",
      render: (value: string) => {
        return value ? `${parseFloat(value).toLocaleString()} AFN` : "-";
      },
    },
    {
      key: "finalAmountUSD",
      title: "سهم نهایی دالری",
      render: (value: string) => {
        return value ? `$${parseFloat(value).toLocaleString()}` : "-";
      },
    },
    {
      key: "finalAmountAFN",
      title: "سهم نهایی افغانی", 
      render: (value: string) => {
        return value ? `${parseFloat(value).toLocaleString()} AFN` : "-";
      },
    },
    {
      key: "actions",
      title: "عملیات",
      render: (value: any, row: DistributionRecord) => (
        <div className="flex space-x-2 rtl:space-x-reverse">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePrint(row.distributionTitle)}
            data-testid={`button-print-${row.id}`}
          >
            <Printer className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport(row.distributionTitle)}
            data-testid={`button-export-${row.id}`}
          >
            <Download className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => deleteMutation.mutate(row.id)}
            data-testid={`button-delete-${row.id}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handlePrint = (distributionTitle: string) => {
    window.print();
  };

  const handleExport = (distributionTitle: string) => {
    // Export functionality will be implemented later
    console.log("Export distribution:", distributionTitle);
  };

  if (isLoading) {
    return <div>در حال بارگذاری...</div>;
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-6 w-6" />
            دوره‌های تقسیم عواید
          </CardTitle>
          <CardDescription>
            مشاهده تاریخچه تمام دوره‌های تقسیم‌بندی عواید
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            title="تاریخچه تقسیم عواید"
            data={history}
            columns={columns}
            loading={isLoading}
          />
        </CardContent>
      </Card>
    </div>
  );
}
