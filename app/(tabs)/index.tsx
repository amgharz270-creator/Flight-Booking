import { ScrollView, Text, View, TextInput, FlatList, Pressable } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { FlightCard, type Flight } from "@/components/ui/flight-card";

// Mock flight data
const MOCK_FLIGHTS: Flight[] = [
  {
    id: "1",
    airline: "SkyWings Airlines",
    departure: { time: "08:00 AM", airport: "New York (JFK)", code: "JFK" },
    arrival: { time: "11:30 AM", airport: "Los Angeles (LAX)", code: "LAX" },
    duration: "5h 30m",
    stops: 0,
    price: 245,
    rating: 4.8,
  },
  {
    id: "2",
    airline: "BlueSky Express",
    departure: { time: "10:15 AM", airport: "New York (JFK)", code: "JFK" },
    arrival: { time: "02:45 PM", airport: "Los Angeles (LAX)", code: "LAX" },
    duration: "5h 30m",
    stops: 1,
    price: 189,
    rating: 4.5,
  },
  {
    id: "3",
    airline: "AeroConnect",
    departure: { time: "02:30 PM", airport: "New York (JFK)", code: "JFK" },
    arrival: { time: "06:00 PM", airport: "Los Angeles (LAX)", code: "LAX" },
    duration: "5h 30m",
    stops: 0,
    price: 320,
    rating: 4.9,
  },
  {
    id: "4",
    airline: "GlobalAir",
    departure: { time: "06:00 PM", airport: "New York (JFK)", code: "JFK" },
    arrival: { time: "10:30 PM", airport: "Los Angeles (LAX)", code: "LAX" },
    duration: "5h 30m",
    stops: 2,
    price: 156,
    rating: 4.2,
  },
];

export default function HomeScreen() {
  const colors = useColors();
  const [from, setFrom] = useState("New York (JFK)");
  const [to, setTo] = useState("Los Angeles (LAX)");
  const [departDate, setDepartDate] = useState<Date | null>(new Date());
  const [returnDate, setReturnDate] = useState<Date | null>(null);
  const [passengers, setPassengers] = useState("1");
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("oneway");
  const [showResults, setShowResults] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  const handleSearch = async () => {
    setSearchLoading(true);
    // Simulate API call
    setTimeout(() => {
      setShowResults(true);
      setSearchLoading(false);
    }, 500);
  };

  const handleFlightSelect = (flight: Flight) => {
    // TODO: Navigate to flight details screen when created
    console.log("Selected flight:", flight.id);
  };

  if (showResults) {
    return (
      <ScreenContainer className="px-4 pt-2">
        <View className="flex-1 gap-4">
          {/* Back Button */}
          <Pressable
            onPress={() => setShowResults(false)}
            className="flex-row items-center gap-2 mb-2"
          >
            <Text className="text-2xl text-primary">←</Text>
            <Text className="text-base font-semibold text-primary">Back to Search</Text>
          </Pressable>

          {/* Results Header */}
          <View className="gap-1 mb-2">
            <Text className="text-3xl font-bold text-foreground">
              {from.split('(')[0].trim()} → {to.split('(')[0].trim()}
            </Text>
            <View className="flex-row items-center gap-2">
              <Text className="text-sm text-muted">
                {departDate?.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </Text>
              <Text className="text-sm text-muted">•</Text>
              <Text className="text-sm text-muted">
                {passengers} passenger{passengers !== "1" ? "s" : ""}
              </Text>
            </View>
          </View>

          {/* Sorting Options */}
          <View className="flex-row gap-2 mb-4">
            <Pressable className="flex-1 bg-primary px-4 py-2.5 rounded-full items-center shadow-sm">
              <Text className="text-white text-sm font-semibold">Cheapest</Text>
            </Pressable>
            <Pressable className="flex-1 bg-surface border border-border px-4 py-2.5 rounded-full items-center">
              <Text className="text-foreground text-sm font-semibold">Fastest</Text>
            </Pressable>
            <Pressable className="flex-1 bg-surface border border-border px-4 py-2.5 rounded-full items-center">
              <Text className="text-foreground text-sm font-semibold">Best</Text>
            </Pressable>
          </View>

          {/* Flight List */}
          <FlatList
            data={MOCK_FLIGHTS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <FlightCard flight={item} onPress={() => handleFlightSelect(item)} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20, gap: 12 }}
          />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="px-4 pt-2">
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        <View className="gap-6">
          {/* Header */}
          <View className="gap-1 mb-2">
            <Text className="text-4xl font-bold text-foreground">Find Flights</Text>
            <Text className="text-base text-muted">Search and book your next adventure</Text>
          </View>

          {/* Trip Type Toggle */}
          <View className="flex-row gap-2 bg-surface rounded-xl p-1.5 border border-border">
            <Pressable
              onPress={() => setTripType("oneway")}
              className={`flex-1 py-3 rounded-lg items-center ${
                tripType === "oneway" ? "bg-primary shadow-sm" : ""
              }`}
            >
              <Text
                className={`font-semibold text-base ${
                  tripType === "oneway" ? "text-white" : "text-foreground"
                }`}
              >
                One Way
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setTripType("roundtrip")}
              className={`flex-1 py-3 rounded-lg items-center ${
                tripType === "roundtrip" ? "bg-primary shadow-sm" : ""
              }`}
            >
              <Text
                className={`font-semibold text-base ${
                  tripType === "roundtrip" ? "text-white" : "text-foreground"
                }`}
              >
                Round Trip
              </Text>
            </Pressable>
          </View>

          {/* From Input */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground uppercase tracking-wide">From</Text>
            <View className="flex-row items-center bg-surface border border-border rounded-xl px-4 py-1">
              <Text className="text-2xl mr-3">📍</Text>
              <TextInput
                placeholder="Departure city"
                placeholderTextColor={colors.muted}
                value={from}
                onChangeText={setFrom}
                className="flex-1 py-4 text-foreground text-base"
                style={{ color: colors.foreground }}
              />
            </View>
          </View>

          {/* To Input */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground uppercase tracking-wide">To</Text>
            <View className="flex-row items-center bg-surface border border-border rounded-xl px-4 py-1">
              <Text className="text-2xl mr-3">🎯</Text>
              <TextInput
                placeholder="Arrival city"
                placeholderTextColor={colors.muted}
                value={to}
                onChangeText={setTo}
                className="flex-1 py-4 text-foreground text-base"
                style={{ color: colors.foreground }}
              />
            </View>
          </View>

          {/* Departure Date */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground uppercase tracking-wide">Departure Date</Text>
            <View className="bg-surface border border-border rounded-xl overflow-hidden">
              <DatePicker
                value={departDate}
                onChange={setDepartDate}
                minimumDate={new Date()}
                placeholder="Select departure date"
              />
            </View>
          </View>

          {/* Return Date (if round trip) */}
          {tripType === "roundtrip" && (
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground uppercase tracking-wide">Return Date</Text>
              <View className="bg-surface border border-border rounded-xl overflow-hidden">
                <DatePicker
                  value={returnDate}
                  onChange={setReturnDate}
                  minimumDate={departDate || new Date()}
                  placeholder="Select return date"
                />
              </View>
            </View>
          )}

          {/* Passengers */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground uppercase tracking-wide">Passengers</Text>
            <View className="flex-row items-center justify-between bg-surface border border-border rounded-xl px-4 py-2">
              <Pressable
                onPress={() => setPassengers(Math.max(1, parseInt(passengers) - 1).toString())}
                className="w-12 h-12 items-center justify-center bg-border/30 rounded-xl"
              >
                <Text className="text-2xl font-bold text-foreground">−</Text>
              </Pressable>
              <View className="items-center">
                <Text className="text-3xl font-bold text-foreground">{passengers}</Text>
                <Text className="text-xs text-muted">passenger{passengers !== "1" ? "s" : ""}</Text>
              </View>
              <Pressable
                onPress={() => setPassengers((parseInt(passengers) + 1).toString())}
                className="w-12 h-12 items-center justify-center bg-border/30 rounded-xl"
              >
                <Text className="text-2xl font-bold text-foreground">+</Text>
              </Pressable>
            </View>
          </View>

          {/* Search Button */}
          <Button
            onPress={handleSearch}
            loading={searchLoading}
            size="lg"
            className="mt-4 rounded-xl"
          >
            <Text className="text-white font-bold text-lg">Search Flights</Text>
          </Button>

          {/* Featured Flights Section */}
          <View className="gap-4 mt-2">
            <View className="flex-row items-center justify-between">
              <Text className="text-2xl font-bold text-foreground">Featured Deals</Text>
              <Text className="text-primary text-sm font-semibold">See All →</Text>
            </View>
            <FlatList
              data={MOCK_FLIGHTS.slice(0, 2)}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <FlightCard flight={item} onPress={() => handleFlightSelect(item)} variant="compact" />
              )}
              scrollEnabled={false}
              contentContainerStyle={{ gap: 12 }}
            />
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}