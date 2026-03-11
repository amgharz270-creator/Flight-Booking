import { ScrollView, Text, View, TextInput, Pressable, Image } from "react-native";
import { useRouter, Link } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { startOAuthLogin } from "@/constants/oauth";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const colors = useColors();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");
      if (Platform.OS !== "web") {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      
      // TODO: Implémenter la logique de connexion
      console.log("Login avec:", { username, password, rememberMe });
      
      // Simulation de connexion réussie
      setTimeout(() => {
        router.replace("/(tabs)");
      }, 1000);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Login failed";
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
          {/* Header avec titre et illustration */}
          <View className="items-center mb-8">
            <View className="w-24 h-24 bg-primary/10 rounded-full items-center justify-center mb-4">
              <Text className="text-4xl">✈️</Text>
            </View>
            <Text className="text-3xl font-bold text-foreground mb-2">
              Welcome Back
            </Text>
            <Text className="text-base text-muted text-center">
              Sign in to continue your journey
            </Text>
          </View>

          {/* Error Message */}
          {error ? (
            <View className="bg-error/10 border border-error rounded-2xl p-4 mb-4">
              <Text className="text-error text-sm font-medium">{error}</Text>
            </View>
          ) : null}

          {/* Formulaire */}
          <View className="gap-5 mb-6">
            {/* Username Input */}
            <View>
              <Text className="text-sm font-medium text-foreground mb-2 ml-1">
                Username
              </Text>
              <View className="flex-row items-center bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl px-4">
                <Text className="text-xl mr-3 text-muted">👤</Text>
                <TextInput
                  placeholder="Enter your username"
                  placeholderTextColor={colors.muted}
                  value={username}
                  onChangeText={setUsername}
                  editable={!loading}
                  autoCapitalize="none"
                  className="flex-1 py-4 text-foreground text-base"
                  style={{ color: colors.foreground }}
                />
              </View>
            </View>

            {/* Password Input */}
            <View>
              <Text className="text-sm font-medium text-foreground mb-2 ml-1">
                Password
              </Text>
              <View className="flex-row items-center bg-[#F5F5F5] dark:bg-[#1e2022] border border-border rounded-2xl px-4">
                <Text className="text-xl mr-3 text-muted">🔒</Text>
                <TextInput
                  placeholder="Enter your password"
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

            {/* Remember Me & Forgot Password */}
            <View className="flex-row items-center justify-between">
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

              <Pressable>
                <Text className="text-sm font-medium text-primary">
                  Forgot Password?
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Login Button */}
          <Pressable
            onPress={handleLogin}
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
              {loading ? "Signing in..." : "Log In"}
            </Text>
          </Pressable>

          {/* Sign Up Link */}
          <View className="flex-row items-center justify-center gap-2 mb-8">
            <Text className="text-muted text-base">
              Don't Have An Account?
            </Text>
            <Link href="/auth/register" asChild>
              <Pressable>
                <Text className="text-primary font-bold text-base">
                  Sign Up
                </Text>
              </Pressable>
            </Link>
          </View>

          {/* Divider */}
          <View className="flex-row items-center gap-4 mb-6">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-muted text-sm">or connect with</Text>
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

          {/* Footer */}
          <Text className="text-center text-muted text-xs mt-8">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}