import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

// Export function for shareholders data with total calculation
export function exportToExcel(data: any[], filename: string, sheetName: string, calculateTotals: boolean = true) {
  try {
    let exportData = [...data];

    // Add total row if requested and data exists
    if (calculateTotals && data.length > 0) {
      const totalRow: any = {};
      
      // Find numeric columns and calculate totals
      const firstRow = data[0];
      let hasNumericData = false;
      
      Object.keys(firstRow).forEach((key, index) => {
        if (index === 0) {
          totalRow[key] = "مجموع کل";
        } else {
          // فقط برای ستون‌های پولی محاسبه انجام می‌شود
          const isMoneyColumn = 
            key.includes('مبلغ') || 
            key.includes('Amount') || 
            key.includes('amount') ||
            key.includes('Dollar') || 
            key.includes('dollar') ||
            key.includes('Afghani') || 
            key.includes('afghani') ||
            key.includes('total') ||
            key.includes('Total') ||
            key.includes('Balance') ||
            key.includes('balance') ||
            key.includes('Rent') ||
            key.includes('rent') ||
            key.includes('کرایه') ||
            key.includes('باقیات') ||
            key.includes('پرداخت') ||
            key.includes('دالر') ||
            key.includes('افغانی') ||
            key.includes('کیلووات') ||
            key.includes('kilowatt') ||
            key.includes('Kilowatt');

          if (isMoneyColumn) {
            const numericValues = data
              .map(row => {
                let value = row[key];
                if (typeof value === 'string') {
                  // Extract numbers from currency formatted strings
                  const cleanValue = value.replace(/[^\d.-]/g, '');
                  return parseFloat(cleanValue);
                }
                return parseFloat(value);
              })
              .filter(val => !isNaN(val) && val !== 0);

            if (numericValues.length > 0) {
              hasNumericData = true;
              const total = numericValues.reduce((sum, val) => sum + val, 0);
              
              // Format the total based on the original format
              const sampleValue = firstRow[key]?.toString() || '';
              if (sampleValue.includes('$') || key.includes('Dollar') || key.includes('dollar') || key.includes('دالر')) {
                totalRow[key] = formatCurrency(total.toString(), 'USD');
              } else if (sampleValue.includes('؋') || key.includes('Afghani') || key.includes('afghani') || key.includes('افغانی')) {
                totalRow[key] = formatCurrency(total.toString(), 'AFN');
              } else if (key.includes('کیلووات') || key.includes('kilowatt') || key.includes('Kilowatt')) {
                totalRow[key] = `${new Intl.NumberFormat('fa-IR').format(total)} کیلووات`;
              } else if (total > 0) {
                totalRow[key] = new Intl.NumberFormat('fa-IR').format(total);
              } else {
                totalRow[key] = "-";
              }
            } else {
              totalRow[key] = "-";
            }
          } else {
            totalRow[key] = "-";
          }
        }
      });

      // Only add total row if there's actual numeric data
      if (hasNumericData) {
        exportData.push(totalRow);
      }
    }

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    
    // Style the total row if it exists
    if (calculateTotals && data.length > 0) {
      const totalRowIndex = exportData.length;
      const range = XLSX.utils.decode_range(worksheet['!ref'] || 'A1');
      
      // Make total row bold (this is a basic implementation)
      for (let col = range.s.c; col <= range.e.c; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: totalRowIndex, c: col });
        if (worksheet[cellAddress]) {
          worksheet[cellAddress].s = {
            font: { bold: true },
            fill: { fgColor: { rgb: "FFFFCC" } }
          };
        }
      }
    }

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const dataBlob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    saveAs(dataBlob, `${filename}_${new Date().toLocaleDateString('fa-IR').replace(/\//g, '-')}.xlsx`);
  } catch (error) {
    console.error('خطا در صادرات فایل:', error);
  }
}

// Helper function to convert Persian numbers to English for Excel
export function convertPersianToEnglish(str: string): string {
  const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  
  let result = str;
  for (let i = 0; i < persianNumbers.length; i++) {
    result = result.replace(new RegExp(persianNumbers[i], 'g'), englishNumbers[i]);
  }
  return result;
}

// Format currency for display
export function formatCurrency(amount: number | string, currency: 'USD' | 'AFN' = 'USD'): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return '0';
  
  const formatted = new Intl.NumberFormat('fa-IR').format(num);
  return currency === 'USD' ? `$${formatted}` : `${formatted} ؋`;
}

// Parse Persian date string
export function parsePersianDate(dateStr: string): Date | null {
  try {
    // Assuming format like 1404/06/11
    const parts = dateStr.split('/');
    if (parts.length === 3) {
      const year = parseInt(parts[0]) - 622; // Rough conversion from Persian to Gregorian
      const month = parseInt(parts[1]) - 1;
      const day = parseInt(parts[2]);
      return new Date(year, month, day);
    }
  } catch (error) {
    console.error('خطا در تبدیل تاریخ:', error);
  }
  return null;
}

// Export to PDF function (placeholder implementation)
export function exportToPDF(data: any, filename: string): void {
  try {
    // Simple implementation - in a real app you'd use a library like jsPDF
    console.log('PDF export not implemented yet', { data, filename });
    alert('قابلیت خروجی PDF هنوز پیاده‌سازی نشده است');
  } catch (error) {
    console.error('خطا در صادرات PDF:', error);
  }
}