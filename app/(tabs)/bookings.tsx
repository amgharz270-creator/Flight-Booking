import { ScrollView, Text, View, FlatList, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface BookingItem {
  id: string;
  confirmationNumber: string;
  airline: string;
  airlineCode: string;
  departure: string;
  arrival: string;
  departureCode: string;
  arrivalCode: string;
  departureDate: string;
  departureTime: string;
  status: "upcoming" | "completed" | "cancelled";
  totalPrice: number;
}

const MOCK_BOOKINGS: BookingItem[] = [
  {
    id: "1",
    confirmationNumber: "ABC123DEF",
    airline: "SkyWings Airlines",
    airlineCode: "SW",
    departure: "New York",
    departureCode: "JFK",
    arrival: "Los Angeles",
    arrivalCode: "LAX",
    departureDate: "2026-04-15",
    departureTime: "08:00 AM",
    status: "upcoming",
    totalPrice: 245,
  },
  {
    id: "2",
    confirmationNumber: "XYZ789GHI",
    airline: "BlueSky Express",
    airlineCode: "BS",
    departure: "Los Angeles",
    departureCode: "LAX",
    arrival: "Chicago",
    arrivalCode: "ORD",
    departureDate: "2026-03-20",
    departureTime: "10:15 AM",
    status: "upcoming",
    totalPrice: 189,
  },
  {
    id: "3",
    confirmationNumber: "PQR456STU",
    airline: "AeroConnect",
    airlineCode: "AC",
    departure: "Chicago",
    departureCode: "ORD",
    arrival: "Miami",
    arrivalCode: "MIA",
    departureDate: "2026-02-10",
    departureTime: "02:30 PM",
    status: "completed",
    totalPrice: 320,
  },
];

function BookingCard({ booking }: { booking: BookingItem }) {
  const colors = useColors();
  const [expanded, setExpanded] = useState(false);

  const statusColors = {
    upcoming: { bg: "bg-primary/10", text: "text-primary", label: "Upcoming" },
    completed: { bg: "bg-success/10", text: "text-success", label: "Completed" },
    cancelled: { bg: "bg-error/10", text: "text-error", label: "Cancelled" },
  };

  const status = statusColors[booking.status];

  return (
    <Pressable
      onPress={() => setExpanded(!expanded)}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      className="bg-surface border border-border rounded-2xl overflow-hidden mb-4"
    >
      {/* Header with Status */}
      <View className="flex-row items-center justify-between p-5 border-b border-border">
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center">
            <Text className="text-primary font-bold text-base">{booking.airlineCode}</Text>
          </View>
          <View>
            <Text className="text-sm font-semibold text-muted">Confirmation</Text>
            <Text className="text-lg font-bold text-foreground">{booking.confirmationNumber}</Text>
          </View>
        </View>
        <View className={`${status.bg} px-4 py-2 rounded-full`}>
          <Text className={`text-xs font-bold ${status.text}`}>{status.label}</Text>
        </View>
      </View>

      {/* Flight Info */}
      <View className="p-5">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-1">
            <Text className="text-2xl font-bold text-foreground">{booking.departureCode}</Text>
            <Text className="text-sm text-muted mt-1">{booking.departure}</Text>
            <Text className="text-xs font-medium text-foreground mt-2">{booking.departureTime}</Text>
          </View>

          <View className="flex-1 items-center">
            <View className="flex-row items-center gap-1 mb-2">
              <View className="w-1.5 h-1.5 rounded-full bg-primary" />
              <View className="w-12 h-0.5 bg-border" />
              <View className="w-1.5 h-1.5 rounded-full bg-primary" />
            </View>
            <Text className="text-xs text-muted">{booking.departureDate}</Text>
          </View>

          <View className="flex-1 items-end">
            <Text className="text-2xl font-bold text-foreground">{booking.arrivalCode}</Text>
            <Text className="text-sm text-muted mt-1">{booking.arrival}</Text>
          </View>
        </View>

        {/* Expanded Details */}
        {expanded && (
          <View className="mt-4 pt-4 border-t border-border gap-4">
            <View className="flex-row justify-between">
              <View>
                <Text className="text-xs text-muted uppercase tracking-wide">Airline</Text>
                <Text className="text-base font-semibold text-foreground mt-1">{booking.airline}</Text>
              </View>
              <View className="items-end">
                <Text className="text-xs text-muted uppercase tracking-wide">Total Paid</Text>
                <Text className="text-2xl font-bold text-primary mt-1">${booking.totalPrice}</Text>
              </View>
            </View>

            <View className="flex-row gap-3 mt-2">
              <Pressable className="flex-1 bg-primary px-4 py-3 rounded-xl items-center">
                <Text className="text-white font-semibold">View Details</Text>
              </Pressable>
              {booking.status === "upcoming" && (
                <Pressable className="flex-1 bg-error/10 px-4 py-3 rounded-xl items-center">
                  <Text className="text-error font-semibold">Cancel</Text>
                </Pressable>
              )}
            </View>
          </View>
        )}

        {/* Expand/Collapse Indicator */}
        <View className="items-center mt-2">
          <Text className="text-muted text-xs">
            {expanded ? "Tap to collapse ↑" : "Tap to expand ↓"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function BookingsScreen() {
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");

  const upcomingBookings = MOCK_BOOKINGS.filter((b) => b.status === "upcoming");
  const pastBookings = MOCK_BOOKINGS.filter((b) => b.status !== "upcoming");
  const displayedBookings = activeTab === "upcoming" ? upcomingBookings : pastBookings;

  return (
    <ScreenContainer className="px-4 pt-2">
      <View className="flex-1">
        {/* Header */}
        <View className="gap-1 mb-6">
          <Text className="text-4xl font-bold text-foreground">My Bookings</Text>
          <Text className="text-base text-muted">View and manage your flight bookings</Text>
        </View>

        {/* Tab Switcher */}
        <View className="flex-row gap-2 bg-surface rounded-xl p-1.5 border border-border mb-6">
          <Pressable
            onPress={() => setActiveTab("upcoming")}
            className={`flex-1 py-3 rounded-lg items-center ${
              activeTab === "upcoming" ? "bg-primary shadow-sm" : ""
            }`}
          >
            <Text
              className={`font-semibold ${
                activeTab === "upcoming" ? "text-white" : "text-foreground"
              }`}
            >
              Upcoming ({upcomingBookings.length})
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setActiveTab("past")}
            className={`flex-1 py-3 rounded-lg items-center ${
              activeTab === "past" ? "bg-primary shadow-sm" : ""
            }`}
          >
            <Text
              className={`font-semibold ${
                activeTab === "past" ? "text-white" : "text-foreground"
              }`}
            >
              Past ({pastBookings.length})
            </Text>
          </Pressable>
        </View>

        {/* Bookings List */}
        {displayedBookings.length > 0 ? (
          <FlatList
            data={displayedBookings}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <BookingCard booking={item} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          <View className="flex-1 items-center justify-center gap-4 py-12">
            <View className="w-24 h-24 bg-surface rounded-full items-center justify-center mb-4">
              <Text className="text-5xl">✈️</Text>
            </View>
            <Text className="text-2xl font-bold text-foreground text-center">
              {activeTab === "upcoming" ? "No Upcoming Flights" : "No Past Bookings"}
            </Text>
            <Text className="text-center text-muted text-base px-8">
              {activeTab === "upcoming" 
                ? "Ready for your next adventure? Search and book a flight now!" 
                : "Your completed journeys will appear here"}
            </Text>
            {activeTab === "upcoming" && (
              <Pressable className="bg-primary px-8 py-4 rounded-xl mt-4">
                <Text className="text-white font-bold text-lg">Search Flights</Text>
              </Pressable>
            )}
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}