import { Pressable, Text, View } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

export interface Flight {
  id: string;
  airline: string;
  departure: {
    time: string;
    airport: string;
    code: string;
  };
  arrival: {
    time: string;
    airport: string;
    code: string;
  };
  duration: string;
  stops: number;
  price: number;
  rating?: number;
  logo?: string;
}

interface FlightCardProps {
  flight: Flight;
  onPress?: () => void;
  variant?: "default" | "compact";
}

export function FlightCard({ flight, onPress, variant = "default" }: FlightCardProps) {
  const colors = useColors();

  const stopsText = flight.stops === 0 ? "Nonstop" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`;
  const isCompact = variant === "compact";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
      className={cn(
        "bg-surface border border-border rounded-2xl p-5",
        isCompact ? "p-4" : "p-5"
      )}
    >
      {/* Airline Header with Rating */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center gap-2">
          <View className="w-8 h-8 bg-primary/10 rounded-full items-center justify-center">
            <Text className="text-primary font-bold text-sm">
              {flight.airline.substring(0, 2).toUpperCase()}
            </Text>
          </View>
          <Text className="text-base font-semibold text-foreground">{flight.airline}</Text>
        </View>
        {flight.rating && (
          <View className="flex-row items-center gap-1 bg-primary/10 px-3 py-1.5 rounded-full">
            <Text className="text-yellow-500 text-sm">★</Text>
            <Text className="text-xs font-semibold text-primary">{flight.rating}</Text>
          </View>
        )}
      </View>

      {/* Flight Times with Visual Route */}
      <View className="flex-row items-center mb-4">
        {/* Departure */}
        <View className="flex-1">
          <Text className="text-2xl font-bold text-foreground">{flight.departure.time}</Text>
          <Text className="text-sm font-medium text-muted mt-1">{flight.departure.code}</Text>
        </View>

        {/* Flight Path Visual */}
        <View className="flex-1 items-center px-2">
          <Text className="text-xs font-medium text-muted mb-1.5">{flight.duration}</Text>
          <View className="flex-row items-center w-full">
            <View className="w-2 h-2 rounded-full bg-primary" />
            <View className="flex-1 h-0.5 bg-border" />
            <View className="w-2 h-2 rounded-full bg-primary" />
          </View>
          <Text className="text-xs font-medium text-muted mt-1.5">{stopsText}</Text>
        </View>

        {/* Arrival */}
        <View className="flex-1 items-end">
          <Text className="text-2xl font-bold text-foreground">{flight.arrival.time}</Text>
          <Text className="text-sm font-medium text-muted mt-1">{flight.arrival.code}</Text>
        </View>
      </View>

      {/* Price and Action */}
      <View className="flex-row items-center justify-between pt-4 border-t border-border">
        <View>
          <Text className="text-xs text-muted uppercase tracking-wide">Starting from</Text>
          <View className="flex-row items-baseline gap-1">
            <Text className="text-2xl font-bold text-primary">${flight.price}</Text>
            <Text className="text-xs text-muted">/person</Text>
          </View>
        </View>
        <View className="bg-primary/10 px-4 py-2 rounded-full">
          <Text className="text-primary font-semibold text-sm">Select →</Text>
        </View>
      </View>
    </Pressable>
  );
}