import { ScrollView, Text, View, TextInput, Pressable } from "react-native";
import { useRouter, Link } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { startOAuthLogin } from "@/constants/oauth";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

export default function RegisterScreen() {
  const router = useRouter();
  const colors = useColors();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async () => {
    try {
      setLoading(true);
      setError("");
      
      // Validation simple
      if (password !== confirmPassword) {
        setError("Passwords don't match");
        return;
      }

      if (Platform.OS !== "web") {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      
      // TODO: Implémenter la logique d'inscription
      console.log("SignUp avec:", { username, email, dateOfBirth, password, rememberMe });
      
      // Simulation d'inscription réussie
      setTimeout(() => {
        router.replace("/(tabs)");
      }, 1000);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Registration failed";
      setError(errorMessage);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer className="bg-white dark:bg-[#151718]">
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-6 py-8">
          {/* Header */}
          <View className="items-center mb-8">
            <View className="w-24 h-24 bg-primary/10 rounded-full items-center justify-center mb-4">
              <Text className="text-4xl">✈️</Text>
            </View>
            <Text className="text-3xl font-bold text-foreground mb-2">
              Create Account
            </Text>
            <Text className="text-base text-muted text-center">
              Sign up to start booking your flights
            </Text>
          </View>

          {/* Error Message */}
          {error ? (
            <View className="bg-error/10 border border-error rounded-2xl p-4 mb-4">
              <Text className="text-error text-sm font-medium">{error}</Text>
            </View>
          ) : null}

          {/* Formulaire */}
          <View className="gap-4 mb-6">
            {/* Username */}
            <View>
              <Text className="text-sm font-medium text-foreground mb-2 ml-1">
                Username
              </Text>
              <View className="flex-row items-center bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl px-4">
                <Text className="text-xl mr-3 text-muted">👤</Text>
                <TextInput
                  placeholder="Choose a username"
                  placeholderTextColor={colors.muted}
                  value={username}
                  onChangeText={setUsername}
                  editable={!loading}
                  className="flex-1 py-4 text-foreground text-base"
                  style={{ color: colors.foreground }}
                />
              </View>
            </View>

            {/* Email or Mobile */}
            <View>
              <Text className="text-sm font-medium text-foreground mb-2 ml-1">
                Email or Mobile
              </Text>
              <View className="flex-row items-center bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl px-4">
                <Text className="text-xl mr-3 text-muted">📧</Text>
                <TextInput
                  placeholder="Enter email or phone"
                  placeholderTextColor={colors.muted}
                  value={email}
                  onChangeText={setEmail}
                  editable={!loading}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="flex-1 py-4 text-foreground text-base"
                  style={{ color: colors.foreground }}
                />
              </View>
            </View>

            {/* Date of Birth */}
            <View>
              <Text className="text-sm font-medium text-foreground mb-2 ml-1">
                Date of Birth
              </Text>
              <View className="flex-row items-center bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl px-4">
                <Text className="text-xl mr-3 text-muted">🎂</Text>
                <TextInput
                  placeholder="DD/MM/YYYY"
                  placeholderTextColor={colors.muted}
                  value={dateOfBirth}
                  onChangeText={setDateOfBirth}
                  editable={!loading}
                  className="flex-1 py-4 text-foreground text-base"
                  style={{ color: colors.foreground }}
                />
              </View>
            </View>

            {/* Password */}
            <View>
              <Text className="text-sm font-medium text-foreground mb-2 ml-1">
                Password
              </Text>
              <View className="flex-row items-center bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl px-4">
                <Text className="text-xl mr-3 text-muted">🔒</Text>
                <TextInput
                  placeholder="Create a password"
                  placeholderTextColor={colors.muted}
                  value={password}
                  onChangeText={setPassword}
                  editable={!loading}
                  secureTextEntry
                  className="flex-1 py-4 text-foreground text-base"
                  style={{ color: colors.foreground }}
                />
              </View>
            </View>

            {/* Confirm Password */}
            <View>
              <Text className="text-sm font-medium text-foreground mb-2 ml-1">
                Confirm Password
              </Text>
              <View className="flex-row items-center bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl px-4">
                <Text className="text-xl mr-3 text-muted">🔒</Text>
                <TextInput
                  placeholder="Confirm your password"
                  placeholderTextColor={colors.muted}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  editable={!loading}
                  secureTextEntry
                  className="flex-1 py-4 text-foreground text-base"
                  style={{ color: colors.foreground }}
                />
              </View>
            </View>

            {/* Remember Me */}
            <Pressable
              onPress={() => setRememberMe(!rememberMe)}
              className="flex-row items-center gap-2"
            >
              <View
                className={`w-5 h-5 rounded-md border-2 items-center justify-center ${
                  rememberMe ? "bg-primary border-primary" : "border-border"
                }`}
              >
                {rememberMe && <Text className="text-white text-xs">✓</Text>}
              </View>
              <Text className="text-sm text-muted">Remember me</Text>
            </Pressable>
          </View>

          {/* Sign Up Button */}
          <Pressable
            onPress={handleSignUp}
            disabled={loading}
            style={({ pressed }) => [
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.9 : 1,
                transform: [{ scale: pressed ? 0.98 : 1 }],
              },
            ]}
            className="rounded-2xl py-4 items-center justify-center mb-6 shadow-lg"
          >
            <Text className="text-white font-bold text-lg">
              {loading ? "Creating Account..." : "Sign Up"}
            </Text>
          </Pressable>

          {/* Login Link */}
          <View className="flex-row items-center justify-center gap-2 mb-8">
            <Text className="text-muted text-base">
              Already have an account?
            </Text>
            <Link href="/auth/login" asChild>
              <Pressable>
                <Text className="text-primary font-bold text-base">
                  LOG IN
                </Text>
              </Pressable>
            </Link>
          </View>

          {/* Divider */}
          <View className="flex-row items-center gap-4 mb-6">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-muted text-sm">or Login with</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          {/* Social Login */}
          <View className="flex-row gap-4">
            <Pressable 
              onPress={startOAuthLogin}
              className="flex-1 bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl py-4 items-center flex-row justify-center gap-3"
            >
              <Text className="text-2xl">G</Text>
              <Text className="text-foreground font-medium">Google</Text>
            </Pressable>

            <Pressable 
              onPress={startOAuthLogin}
              className="flex-1 bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl py-4 items-center flex-row justify-center gap-3"
            >
              <Text className="text-2xl">📘</Text>
              <Text className="text-foreground font-medium">Facebook</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}