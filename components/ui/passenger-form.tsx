import { View, Text, TextInput, ScrollView } from "react-native";
import { useColors } from "@/hooks/use-colors";

export interface PassengerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
}

interface PassengerFormProps {
  passenger: PassengerInfo;
  onChange: (passenger: PassengerInfo) => void;
  passengerNumber: number;
}

export function PassengerForm({ passenger, onChange, passengerNumber }: PassengerFormProps) {
  const colors = useColors();

  const handleChange = (field: keyof PassengerInfo, value: string) => {
    onChange({ ...passenger, [field]: value });
  };

  return (
    <View className="bg-surface border border-border rounded-lg p-4 gap-4 mb-4">
      <Text className="text-lg font-bold text-foreground">Passenger {passengerNumber}</Text>

      {/* First Name */}
      <View className="gap-2">
        <Text className="text-sm font-semibold text-foreground">First Name</Text>
        <TextInput
          placeholder="Enter first name"
          placeholderTextColor={colors.muted}
          value={passenger.firstName}
          onChangeText={(value) => handleChange("firstName", value)}
          className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
          style={{ color: colors.foreground }}
        />
      </View>

      {/* Last Name */}
      <View className="gap-2">
        <Text className="text-sm font-semibold text-foreground">Last Name</Text>
        <TextInput
          placeholder="Enter last name"
          placeholderTextColor={colors.muted}
          value={passenger.lastName}
          onChangeText={(value) => handleChange("lastName", value)}
          className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
          style={{ color: colors.foreground }}
        />
      </View>

      {/* Email */}
      <View className="gap-2">
        <Text className="text-sm font-semibold text-foreground">Email</Text>
        <TextInput
          placeholder="Enter email"
          placeholderTextColor={colors.muted}
          value={passenger.email}
          onChangeText={(value) => handleChange("email", value)}
          keyboardType="email-address"
          autoCapitalize="none"
          className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
          style={{ color: colors.foreground }}
        />
      </View>

      {/* Phone */}
      <View className="gap-2">
        <Text className="text-sm font-semibold text-foreground">Phone</Text>
        <TextInput
          placeholder="Enter phone number"
          placeholderTextColor={colors.muted}
          value={passenger.phone}
          onChangeText={(value) => handleChange("phone", value)}
          keyboardType="phone-pad"
          className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
          style={{ color: colors.foreground }}
        />
      </View>

      {/* Date of Birth */}
      <View className="gap-2">
        <Text className="text-sm font-semibold text-foreground">Date of Birth</Text>
        <TextInput
          placeholder="MM/DD/YYYY"
          placeholderTextColor={colors.muted}
          value={passenger.dateOfBirth}
          onChangeText={(value) => handleChange("dateOfBirth", value)}
          className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
          style={{ color: colors.foreground }}
        />
      </View>
    </View>
  );
}
