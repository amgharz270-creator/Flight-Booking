import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ProfileScreen() {
  const colors = useColors();
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleLogout = async () => {
    await logout();
  };

  const handleSaveProfile = () => {
    // TODO: Implement profile update API call
    setIsEditing(false);
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6 pb-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-4xl font-bold text-foreground">Profile</Text>
            <Text className="text-base text-muted">Manage your account settings</Text>
          </View>

          {/* Profile Card */}
          <View className="bg-surface border border-border rounded-lg p-6 gap-4">
            {/* Avatar */}
            <View className="items-center">
              <View className="w-20 h-20 rounded-full bg-primary items-center justify-center mb-4">
                <Text className="text-4xl">👤</Text>
              </View>
              <Text className="text-2xl font-bold text-foreground">{user?.name || "User"}</Text>
              <Text className="text-sm text-muted mt-1">{user?.email || "No email"}</Text>
            </View>

            {/* Divider */}
            <View className="h-px bg-border" />

            {/* Account Info */}
            {isEditing ? (
              <View className="gap-4">
                {/* Name Input */}
                <View className="gap-2">
                  <Text className="text-sm font-semibold text-foreground">Full Name</Text>
                  <TextInput
                    placeholder="Enter your name"
                    placeholderTextColor={colors.muted}
                    value={name}
                    onChangeText={setName}
                    className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
                    style={{ color: colors.foreground }}
                  />
                </View>

                {/* Email Input */}
                <View className="gap-2">
                  <Text className="text-sm font-semibold text-foreground">Email</Text>
                  <TextInput
                    placeholder="Enter your email"
                    placeholderTextColor={colors.muted}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={false}
                    className="bg-background border border-border rounded-lg px-4 py-3 text-muted opacity-50"
                    style={{ color: colors.muted }}
                  />
                </View>

                {/* Action Buttons */}
                <View className="flex-row gap-3 mt-2">
                  <Button
                    onPress={handleSaveProfile}
                    variant="primary"
                    size="md"
                    className="flex-1"
                  >
                    Save Changes
                  </Button>
                  <Button
                    onPress={() => setIsEditing(false)}
                    variant="outline"
                    size="md"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </View>
              </View>
            ) : (
              <View className="gap-3">
                <View className="gap-1">
                  <Text className="text-xs font-semibold text-muted uppercase">Full Name</Text>
                  <Text className="text-base text-foreground">{user?.name || "Not set"}</Text>
                </View>

                <View className="gap-1">
                  <Text className="text-xs font-semibold text-muted uppercase">Email</Text>
                  <Text className="text-base text-foreground">{user?.email || "Not set"}</Text>
                </View>

                <View className="gap-1">
                  <Text className="text-xs font-semibold text-muted uppercase">Member Since</Text>
                  <Text className="text-base text-foreground">
                    {user?.lastSignedIn
                      ? new Date(user.lastSignedIn).toLocaleDateString()
                      : "Unknown"}
                  </Text>
                </View>

                <Button
                  onPress={() => setIsEditing(true)}
                  variant="outline"
                  size="md"
                  className="mt-2"
                >
                  Edit Profile
                </Button>
              </View>
            )}
          </View>

          {/* Preferences Section */}
          <View className="gap-3">
            <Text className="text-xl font-bold text-foreground">Preferences</Text>

            <Pressable className="bg-surface border border-border rounded-lg p-4 flex-row items-center justify-between">
              <View className="gap-1">
                <Text className="text-base font-semibold text-foreground">Notifications</Text>
                <Text className="text-sm text-muted">Manage push notifications</Text>
              </View>
              <Text className="text-2xl">→</Text>
            </Pressable>

            <Pressable className="bg-surface border border-border rounded-lg p-4 flex-row items-center justify-between">
              <View className="gap-1">
                <Text className="text-base font-semibold text-foreground">Language</Text>
                <Text className="text-sm text-muted">English</Text>
              </View>
              <Text className="text-2xl">→</Text>
            </Pressable>

            <Pressable className="bg-surface border border-border rounded-lg p-4 flex-row items-center justify-between">
              <View className="gap-1">
                <Text className="text-base font-semibold text-foreground">Theme</Text>
                <Text className="text-sm text-muted">Auto</Text>
              </View>
              <Text className="text-2xl">→</Text>
            </Pressable>
          </View>

          {/* Support Section */}
          <View className="gap-3">
            <Text className="text-xl font-bold text-foreground">Support</Text>

            <Pressable className="bg-surface border border-border rounded-lg p-4 flex-row items-center justify-between">
              <View className="gap-1">
                <Text className="text-base font-semibold text-foreground">Help & Support</Text>
                <Text className="text-sm text-muted">Contact our support team</Text>
              </View>
              <Text className="text-2xl">→</Text>
            </Pressable>

            <Pressable className="bg-surface border border-border rounded-lg p-4 flex-row items-center justify-between">
              <View className="gap-1">
                <Text className="text-base font-semibold text-foreground">About</Text>
                <Text className="text-sm text-muted">App version 1.0.0</Text>
              </View>
              <Text className="text-2xl">→</Text>
            </Pressable>
          </View>

          {/* Logout Button */}
          <Button
            onPress={handleLogout}
            variant="outline"
            size="lg"
            className="border-error"
          >
            <Text className="text-error font-semibold">Logout</Text>
          </Button>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
