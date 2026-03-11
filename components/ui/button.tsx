import { Pressable, Text, View } from "react-native";
import { cn } from "@/lib/utils";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

interface ButtonProps {
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  haptic?: boolean;
}

export function Button({
  onPress,
  disabled = false,
  loading = false,
  variant = "primary",
  size = "md",
  children,
  className,
  haptic = true,
}: ButtonProps) {
  const handlePress = async () => {
    if (haptic && Platform.OS !== "web") {
      try {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch (e) {
        // Haptics not available
      }
    }
    onPress?.();
  };

  const isDisabled = disabled || loading;

  const baseClasses = "rounded-lg items-center justify-center flex-row gap-2";

  const variantClasses = {
    primary: "bg-primary",
    secondary: "bg-surface border border-border",
    outline: "border-2 border-primary",
    ghost: "bg-transparent",
  };

  const sizeClasses = {
    sm: "px-4 py-2",
    md: "px-6 py-3",
    lg: "px-8 py-4",
  };

  const textVariantClasses = {
    primary: "text-white",
    secondary: "text-foreground",
    outline: "text-primary",
    ghost: "text-primary",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      style={({ pressed }) => [
        {
          opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
          transform: [{ scale: pressed && !isDisabled ? 0.97 : 1 }],
        },
      ]}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        isDisabled && "opacity-50",
        className
      )}
    >
      {typeof children === "string" ? (
        <Text
          className={cn(
            "font-semibold",
            textVariantClasses[variant],
            textSizeClasses[size]
          )}
        >
          {loading ? "Loading..." : children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}
