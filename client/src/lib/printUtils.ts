
/**
 * Print utility functions for printing tables and content
 */

export const printTable = (data: any[], title: string, columns: any[], calculateTotals: boolean = true) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const rtlStyle = `
    body { 
      font-family: 'Tahoma', 'Arial', sans-serif; 
      direction: rtl; 
      text-align: right;
      margin: 20px;
      font-size: 14px;
    }
    h1 { 
      text-align: center; 
      color: #333; 
      margin-bottom: 30px;
      border-bottom: 2px solid #ddd;
      padding-bottom: 10px;
    }
    table { 
      width: 100%; 
      border-collapse: collapse; 
      margin-top: 20px;
      direction: rtl;
    }
    th, td { 
      border: 1px solid #ddd; 
      padding: 8px; 
      text-align: right;
    }
    th { 
      background-color: #f2f2f2; 
      font-weight: bold;
    }
    tr:nth-child(even) { 
      background-color: #f9f9f9; 
    }
    .print-date {
      text-align: left;
      font-size: 12px;
      color: #666;
      margin-bottom: 20px;
    }
    @media print {
      body { margin: 0; }
      .no-print { display: none; }
    }
  `;

  const currentDate = new Date().toLocaleDateString('fa-IR');
  
  let tableHTML = `
    <!DOCTYPE html>
    <html dir="rtl">
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <style>${rtlStyle}</style>
    </head>
    <body>
      <div class="print-date">تاریخ پرینت: ${currentDate}</div>
      <h1>${title}</h1>
      <table>
        <thead>
          <tr>
  `;

  // Add table headers
  columns.forEach(column => {
    tableHTML += `<th>${column.title}</th>`;
  });
  tableHTML += `</tr></thead><tbody>`;

  // Add table rows
  data.forEach(row => {
    tableHTML += `<tr>`;
    columns.forEach(column => {
      let cellValue = row[column.key];
      
      // Apply render function if exists
      if (column.render && typeof column.render === 'function') {
        cellValue = column.render(cellValue, row);
        // Strip HTML tags for print
        if (typeof cellValue === 'string') {
          cellValue = cellValue.replace(/<[^>]*>/g, '');
        }
      }
      
      tableHTML += `<td>${cellValue || '-'}</td>`;
    });
    tableHTML += `</tr>`;
  });

  // Add total row if requested and data exists
  if (calculateTotals && data.length > 0) {
    tableHTML += `<tr style="font-weight: bold; background-color: #f0f0f0; border-top: 2px solid #333;">`;
    
    let hasNumericData = false;
    
    columns.forEach((column, index) => {
      if (index === 0) {
        tableHTML += `<td style="font-weight: bold; color: #333;">مجموع کل (${data.length} مورد)</td>`;
      } else {
        // فقط برای ستون‌های پولی محاسبه انجام می‌شود
        const isMoneyColumn = 
          column.title?.includes('مبلغ') || 
          column.key?.includes('Amount') || 
          column.key?.includes('amount') ||
          column.key?.includes('Dollar') || 
          column.key?.includes('dollar') ||
          column.key?.includes('Afghani') || 
          column.key?.includes('afghani') ||
          column.key?.includes('total') ||
          column.key?.includes('Total') ||
          column.key?.includes('Balance') ||
          column.key?.includes('balance') ||
          column.key?.includes('Rent') ||
          column.key?.includes('rent') ||
          column.key?.includes('کرایه') ||
          column.key?.includes('باقیات') ||
          column.key?.includes('پرداخت') ||
          column.title?.includes('دالر') ||
          column.title?.includes('افغانی') ||
          column.title?.includes('کرایه') ||
          column.title?.includes('باقیات') ||
          column.title?.includes('پرداخت');

        const isKilowattColumn = column.title?.includes('کیلووات') || column.key?.includes('kilowatt') || column.key?.includes('Kilowatt');
        
        if (isMoneyColumn || isKilowattColumn) {
          const numericValues = data
            .map(row => {
              let value = row[column.key];
              if (column.render && typeof column.render === 'function') {
                value = column.render(value, row);
                if (typeof value === 'string') {
                  value = value.replace(/<[^>]*>/g, '');
                }
              }
              if (typeof value === 'string') {
                const cleanValue = value.replace(/[^\d.-]/g, '');
                return parseFloat(cleanValue);
              }
              return parseFloat(value);
            })
            .filter(val => !isNaN(val) && val !== 0);

          if (numericValues.length > 0) {
            hasNumericData = true;
            const total = numericValues.reduce((sum, val) => sum + val, 0);
            const firstValue = data[0][column.key];
            let formattedTotal;
            
            if (column.render && typeof column.render === 'function') {
              const renderedFirst = column.render(firstValue, data[0]);
              if (typeof renderedFirst === 'string' && renderedFirst.includes('$')) {
                formattedTotal = `$${new Intl.NumberFormat('fa-IR').format(total)}`;
              } else if (typeof renderedFirst === 'string' && renderedFirst.includes('؋')) {
                formattedTotal = `${new Intl.NumberFormat('fa-IR').format(total)} ؋`;
              } else if (isKilowattColumn) {
                formattedTotal = `${new Intl.NumberFormat('fa-IR').format(total)} کیلووات`;
              } else {
                formattedTotal = new Intl.NumberFormat('fa-IR').format(total);
              }
            } else {
              if (isKilowattColumn) {
                formattedTotal = `${new Intl.NumberFormat('fa-IR').format(total)} کیلووات`;
              } else if (column.title?.includes('دالر') || column.key?.includes('Dollar') || column.key?.includes('dollar')) {
                formattedTotal = `$${new Intl.NumberFormat('fa-IR').format(total)}`;
              } else if (column.title?.includes('افغانی') || column.key?.includes('Afghani') || column.key?.includes('afghani')) {
                formattedTotal = `${new Intl.NumberFormat('fa-IR').format(total)} ؋`;
              } else {
                formattedTotal = `${new Intl.NumberFormat('fa-IR').format(total)}`;
              }
            }
            
            tableHTML += `<td style="font-weight: bold; color: #2563eb;">${formattedTotal}</td>`;
          } else {
            tableHTML += `<td style="font-weight: bold;">-</td>`;
          }
        } else {
          tableHTML += `<td style="font-weight: bold;">-</td>`;
        }
      }
    });
    
    tableHTML += `</tr>`;
    
    // Add a summary footer if there's numeric data
    if (hasNumericData) {
      tableHTML += `<tr><td colspan="${columns.length}" style="text-align: center; font-size: 12px; color: #666; padding: 10px;">جمع‌آوری شده در تاریخ: ${new Date().toLocaleDateString('fa-IR')} - ساعت: ${new Date().toLocaleTimeString('fa-IR')}</td></tr>`;
    }
  }

  tableHTML += `
        </tbody>
      </table>
      <script>
        window.onload = function() {
          window.print();
        }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(tableHTML);
  printWindow.document.close();
};

export const printCustomerAccount = (customerData: any, customerName: string) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const rtlStyle = `
    body { 
      font-family: 'Tahoma', 'Arial', sans-serif; 
      direction: rtl; 
      text-align: right;
      margin: 20px;
      font-size: 14px;
    }
    h1, h2 { 
      text-align: center; 
      color: #333; 
      margin-bottom: 20px;
    }
    .customer-info {
      background-color: #f5f5f5;
      padding: 15px;
      margin-bottom: 20px;
      border-radius: 5px;
    }
    .section {
      margin-bottom: 30px;
      page-break-inside: avoid;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-bottom: 20px;
    }
    .summary-card {
      border: 1px solid #ddd;
      padding: 15px;
      border-radius: 5px;
    }
    table { 
      width: 100%; 
      border-collapse: collapse; 
      margin-top: 10px;
    }
    th, td { 
      border: 1px solid #ddd; 
      padding: 8px; 
      text-align: right;
    }
    th { 
      background-color: #f2f2f2; 
      font-weight: bold;
    }
    .print-date {
      text-align: left;
      font-size: 12px;
      color: #666;
      margin-bottom: 20px;
    }
    @media print {
      body { margin: 0; }
      .summary-grid { grid-template-columns: 1fr; }
    }
  `;

  const currentDate = new Date().toLocaleDateString('fa-IR');
  
  let html = `
    <!DOCTYPE html>
    <html dir="rtl">
    <head>
      <meta charset="UTF-8">
      <title>صورت حساب ${customerName}</title>
      <style>${rtlStyle}</style>
    </head>
    <body>
      <div class="print-date">تاریخ پرینت: ${currentDate}</div>
      <h1>مرکز تجارتی المدینه</h1>
      <h2>صورت حساب کامل - ${customerName}</h2>
      
      <div class="customer-info">
        <h3>اطلاعات مشتری</h3>
        <p><strong>نام:</strong> ${customerName}</p>
        <p><strong>تعداد قراردادها:</strong> ${customerData.rentals?.length || 0}</p>
        <p><strong>تعداد رسیدات:</strong> ${customerData.receipts?.length || 0}</p>
      </div>

      <div class="summary-grid">
        <div class="summary-card">
          <h3>خلاصه مالی</h3>
          <p><strong>کل هزینه‌ها:</strong> ${customerData.summary?.totalCharges || 0}$</p>
          <p><strong>کل پرداختی:</strong> ${customerData.summary?.totalPaymentsReceived || 0}$</p>
          <p><strong>باقیات خالص:</strong> ${Math.abs(customerData.summary?.netBalance || 0)}$ ${(customerData.summary?.netBalance || 0) > 0 ? '(بدهکار)' : (customerData.summary?.netBalance || 0) < 0 ? '(اعتبار)' : '(تسویه)'}</p>
        </div>
      </div>
  `;

  // Add contracts section
  if (customerData.rentals?.length > 0) {
    html += `
      <div class="section">
        <h3>قراردادهای کرایه</h3>
        <table>
          <thead>
            <tr>
              <th>شماره دکان</th>
              <th>کرایه ماهانه</th>
              <th>مدت قرارداد</th>
              <th>مجموع قرارداد</th>
              <th>پیش پرداخت</th>
              <th>مبلغ باقی</th>
              <th>تاریخ شروع</th>
              <th>تاریخ پایان</th>
            </tr>
          </thead>
          <tbody>
    `;
    
    customerData.rentals.forEach((rental: any) => {
      const monthlyRent = parseFloat(rental.monthlyRentDollar || "0");
      const contractMonths = parseInt(rental.contractMonths || "1");
      const totalContract = monthlyRent * contractMonths;
      const advancePayment = parseFloat(rental.advancePayment || "0");
      const remaining = Math.max(0, totalContract - advancePayment);
      
      html += `
        <tr>
          <td>${rental.shopNumber}</td>
          <td>$${monthlyRent}</td>
          <td>${contractMonths} ماه</td>
          <td>$${totalContract}</td>
          <td>$${advancePayment}</td>
          <td>$${remaining}</td>
          <td>${rental.startDate || '-'}</td>
          <td>${rental.endDate || '-'}</td>
        </tr>
      `;
    });
    
    html += `</tbody></table></div>`;
  }

  // Add receipts section
  if (customerData.receipts?.length > 0) {
    html += `
      <div class="section">
        <h3>رسیدات پرداختی</h3>
        <table>
          <thead>
            <tr>
              <th>شماره رسید</th>
              <th>تاریخ</th>
              <th>نوع پرداخت</th>
              <th>مبلغ</th>
              <th>ارز</th>
              <th>توضیحات</th>
            </tr>
          </thead>
          <tbody>
    `;
    
    customerData.receipts.forEach((receipt: any) => {
      html += `
        <tr>
          <td>${receipt.receiptNumber}</td>
          <td>${receipt.date}</td>
          <td>${receipt.paymentType}</td>
          <td>${receipt.amountPaid}</td>
          <td>${receipt.currency}</td>
          <td>${receipt.description || '-'}</td>
        </tr>
      `;
    });
    
    html += `</tbody></table></div>`;
  }

  html += `
      <script>
        window.onload = function() {
          window.print();
        }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};
