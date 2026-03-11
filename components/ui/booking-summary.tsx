import { View, Text } from "react-native";

export interface BookingSummaryData {
  flightAirline: string;
  departure: string;
  arrival: string;
  departureTime: string;
  arrivalTime: string;
  passengers: number;
  basePrice: number;
  taxes: number;
  fees: number;
  discount?: number;
}

interface BookingSummaryProps {
  data: BookingSummaryData;
}

export function BookingSummary({ data }: BookingSummaryProps) {
  const subtotal = data.basePrice * data.passengers;
  const totalTaxes = data.taxes * data.passengers;
  const totalFees = data.fees * data.passengers;
  const totalDiscount = data.discount ? data.discount * data.passengers : 0;
  const total = subtotal + totalTaxes + totalFees - totalDiscount;

  return (
    <View className="bg-surface border border-border rounded-lg p-4 gap-4">
      {/* Flight Info */}
      <View className="gap-2">
        <Text className="text-lg font-bold text-foreground">{data.flightAirline}</Text>
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-bold text-foreground">{data.departureTime}</Text>
            <Text className="text-sm text-muted mt-1">{data.departure}</Text>
          </View>
          <View className="flex-1 items-center px-2">
            <Text className="text-xs text-muted">→</Text>
          </View>
          <View className="items-end">
            <Text className="text-2xl font-bold text-foreground">{data.arrivalTime}</Text>
            <Text className="text-sm text-muted mt-1">{data.arrival}</Text>
          </View>
        </View>
      </View>

      {/* Divider */}
      <View className="h-px bg-border" />

      {/* Price Breakdown */}
      <View className="gap-2">
        <View className="flex-row justify-between">
          <Text className="text-sm text-muted">
            Base Price ({data.passengers} passenger{data.passengers > 1 ? "s" : ""})
          </Text>
          <Text className="text-sm font-semibold text-foreground">${subtotal.toFixed(2)}</Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-sm text-muted">Taxes & Surcharges</Text>
          <Text className="text-sm font-semibold text-foreground">${totalTaxes.toFixed(2)}</Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-sm text-muted">Fees</Text>
          <Text className="text-sm font-semibold text-foreground">${totalFees.toFixed(2)}</Text>
        </View>

        {totalDiscount > 0 && (
          <View className="flex-row justify-between">
            <Text className="text-sm text-success">Discount</Text>
            <Text className="text-sm font-semibold text-success">-${totalDiscount.toFixed(2)}</Text>
          </View>
        )}
      </View>

      {/* Divider */}
      <View className="h-px bg-border" />

      {/* Total */}
      <View className="flex-row justify-between items-center">
        <Text className="text-base font-bold text-foreground">Total</Text>
        <Text className="text-2xl font-bold text-primary">${total.toFixed(2)}</Text>
      </View>
    </View>
  );
}
