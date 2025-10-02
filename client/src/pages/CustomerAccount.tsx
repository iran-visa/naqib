import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, DollarSign, Calendar, FileText } from "lucide-react";
import { format } from "date-fns";

export default function CustomerAccount() {
  const { customerName } = useParams();
  
  const { data: customer, isLoading } = useQuery({
    queryKey: [`/api/customer-balances/${encodeURIComponent(customerName || '')}`],
    enabled: !!customerName
  });

  const { data: rentals } = useQuery({
    queryKey: [`/api/shop-rentals/customer/${encodeURIComponent(customerName || '')}`],
    enabled: !!customerName
  });

  const { data: receipts } = useQuery({
    queryKey: [`/api/receipts/customer/${encodeURIComponent(customerName || '')}`],
    enabled: !!customerName
  });

  if (isLoading) {
    return <div className="flex justify-center p-8">در حال بارگذاری...</div>;
  }

  if (!customer) {
    return <div className="flex justify-center p-8">مشتری یافت نشد</div>;
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => window.history.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          بازگشت
        </Button>
        <h1 className="text-3xl font-bold">حساب مشتری: {customer.customerName}</h1>
      </div>

      {/* Customer Info */}
      <Card>
        <CardHeader>
          <CardTitle>اطلاعات مشتری</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">نام مشتری</label>
            <p className="text-lg">{customer.customerName}</p>
          </div>
          {customer.fatherName && (
            <div>
              <label className="text-sm font-medium text-muted-foreground">ولد</label>
              <p className="text-lg">{customer.fatherName}</p>
            </div>
          )}
          <div>
            <label className="text-sm font-medium text-muted-foreground">مانده حساب</label>
            <p className="text-lg font-bold">
              {customer.balanceAFN > 0 ? `${customer.balanceAFN.toLocaleString()} افغانی` : ''}
              {customer.balanceAFN > 0 && customer.balanceUSD > 0 ? ' | ' : ''}
              {customer.balanceUSD > 0 ? `$${customer.balanceUSD.toLocaleString()}` : ''}
              {customer.balanceAFN === 0 && customer.balanceUSD === 0 ? 'بدون مانده' : ''}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Rental Contracts */}
      {rentals && rentals.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>قراردادهای کرایه</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {rentals.map((rental: any) => (
                <div key={rental.id} className="border rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">شماره دکان</label>
                      <p>{rental.shopNumber}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">کرایه ماهانه</label>
                      <p className="font-medium">
                        {rental.currency === 'USD' ? `$${rental.monthlyRent}` : `${rental.monthlyRent} افغانی`}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">تاریخ شروع</label>
                      <p>{format(new Date(rental.contractStartDate), 'yyyy/MM/dd')}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">تاریخ پایان</label>
                      <p>{format(new Date(rental.contractEndDate), 'yyyy/MM/dd')}</p>
                    </div>
                  </div>
                  <div className="mt-2">
                    <Badge variant={rental.contractStatus === 'active' ? 'default' : 'secondary'}>
                      {rental.contractStatus === 'active' ? 'فعال' : 'غیرفعال'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Payment Receipts */}
      {receipts && receipts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>رسیدات پرداخت</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {receipts.map((receipt: any) => (
                <div key={receipt.id} className="flex items-center justify-between border rounded-lg p-3">
                  <div className="flex items-center gap-4">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">رسید #{receipt.receiptNumber}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(receipt.date), 'yyyy/MM/dd')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      {receipt.currency === 'USD' ? `$${receipt.amount}` : `${receipt.amount} افغانی`}
                    </p>
                    <p className="text-sm text-muted-foreground">{receipt.paymentType}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}