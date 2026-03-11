// components/bookings/CreateBookingButton.tsx
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/button";
import { Alert } from "react-native";

export function CreateBookingButton({ flightId }: { flightId: number }) {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  
  const createBooking = trpc.bookings.create.useMutation({
    onSuccess: (data) => {
      router.push(`/booking-confirmation/${data.bookingNumber}`);
    },
    onError: (error) => {
      if (error.data?.code === 'UNAUTHORIZED') {
        Alert.alert(
          "Authentication Required",
          "Please log in to book this flight",
          [
            { text: "Cancel", style: "cancel" },
            { text: "Log In", onPress: () => router.push("/auth/login") }
          ]
        );
      } else {
        Alert.alert("Error", error.message);
      }
    },
  });

  const handlePress = () => {
    if (!isAuthenticated) {
      Alert.alert(
        "Authentication Required",
        "Please log in to book this flight",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Log In", onPress: () => router.push("/auth/login") }
        ]
      );
      return;
    }
    
    createBooking.mutate({
      flightId,
      passengers: [/* passenger data */],
    });
  };

  return (
    <Button onPress={handlePress} loading={createBooking.isLoading}>
      {isAuthenticated ? "Book Now" : "Login to Book"}
    </Button>
  );
}