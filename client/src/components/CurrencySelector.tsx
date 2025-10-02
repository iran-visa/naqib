import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign } from "lucide-react";
import { useCurrency } from "./CurrencyProvider";

interface CurrencySelectorProps {
  className?: string;
  showIcon?: boolean;
  size?: 'default' | 'sm';
}

export function CurrencySelector({ className = "", showIcon = true, size = 'default' }: CurrencySelectorProps) {
  const { selectedCurrency, setSelectedCurrency } = useCurrency();

  return (
    <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
      <SelectTrigger 
        className={`${size === 'sm' ? 'h-8 text-sm' : ''} ${className}`}
        data-testid="select-currency"
      >
        <div className="flex items-center gap-2">
          {showIcon && <DollarSign className="h-4 w-4" />}
          <SelectValue placeholder="انتخاب ارز" />
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="USD" data-testid="currency-usd">
          <div className="flex items-center gap-2">
            <span className="font-mono">$</span>
            <span>دالر آمریکا (USD)</span>
          </div>
        </SelectItem>
        <SelectItem value="AFN" data-testid="currency-afn">
          <div className="flex items-center gap-2">
            <span className="font-mono">؋</span>
            <span>افغانی (AFN)</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}