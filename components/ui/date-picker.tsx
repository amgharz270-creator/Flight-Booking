import { Pressable, Text, View } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface DatePickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
  minimumDate?: Date;
  placeholder?: string;
}

export function DatePicker({
  value,
  onChange,
  minimumDate,
  placeholder = "Select date",
}: DatePickerProps) {
  const colors = useColors();
  const [showPicker, setShowPicker] = useState(false);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatShortDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const handleDateChange = (offset: number) => {
    const newDate = new Date(value || new Date());
    newDate.setDate(newDate.getDate() + offset);
    if (!minimumDate || newDate >= minimumDate) {
      onChange(newDate);
    }
  };

  const quickSelectDates = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    return [
      { label: "Today", date: today },
      { label: "Tomorrow", date: tomorrow },
      { label: "Next Week", date: nextWeek },
    ];
  };

  return (
    <View>
      <Pressable
        onPress={() => setShowPicker(!showPicker)}
        className="flex-row items-center justify-between px-4 py-4"
      >
        <View className="flex-row items-center gap-3">
          <Text className="text-2xl">📅</Text>
          <View>
            <Text className={value ? "text-foreground font-semibold text-base" : "text-muted text-base"}>
              {value ? formatDate(value) : placeholder}
            </Text>
            {value && (
              <Text className="text-xs text-muted mt-0.5">
                {formatShortDate(value)}
              </Text>
            )}
          </View>
        </View>
        <Text className="text-xl text-muted">{showPicker ? "▲" : "▼"}</Text>
      </Pressable>

      {showPicker && (
        <View className="bg-surface border-t border-border p-4 gap-4">
          {/* Quick Select */}
          <View className="flex-row gap-2">
            {quickSelectDates().map((item) => (
              <Pressable
                key={item.label}
                onPress={() => {
                  onChange(item.date);
                  setShowPicker(false);
                }}
                className="flex-1 bg-background border border-border px-3 py-2 rounded-lg items-center"
              >
                <Text className="text-foreground text-sm font-medium">{item.label}</Text>
              </Pressable>
            ))}
          </View>

          {/* Navigation */}
          <View className="flex-row justify-between items-center">
            <Pressable
              onPress={() => handleDateChange(-1)}
              className="px-4 py-3 bg-primary rounded-xl flex-row items-center gap-2"
            >
              <Text className="text-white">←</Text>
              <Text className="text-white font-semibold">Prev</Text>
            </Pressable>
            <Text className="text-foreground font-semibold text-base">
              {value ? formatShortDate(value) : "Select Date"}
            </Text>
            <Pressable
              onPress={() => handleDateChange(1)}
              className="px-4 py-3 bg-primary rounded-xl flex-row items-center gap-2"
            >
              <Text className="text-white font-semibold">Next</Text>
              <Text className="text-white">→</Text>
            </Pressable>
          </View>

          {/* Done Button */}
          <Pressable
            onPress={() => setShowPicker(false)}
            className="px-4 py-3 bg-border rounded-xl items-center"
          >
            <Text className="text-foreground font-semibold text-base">Done</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}