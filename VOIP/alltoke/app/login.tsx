import { useEffect, useState } from "react";
import { Link, useRouter } from "expo-router";
import { SafeAreaView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (email === "test@alltoke.com" && password === "1234") {
      // Example of pre-fill behavior, but login still uses OTP flow
    }
  }, [email, password]);

  return (
    <SafeAreaView className="flex-1 bg-white px-6 py-8">
      <View className="mb-10 mt-12">
        <Text className="text-3xl font-bold text-black">Welcome Back</Text>
        <Text className="mt-2 text-base text-gray-500">Login to continue</Text>
      </View>

      <View className="space-y-4">
        <View className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
          <Text className="mb-1 text-xs text-gray-500">Email or Phone</Text>
          <TextInput
            className="h-10 text-base text-black"
            placeholder="you@example.com"
            placeholderTextColor="#9ca3af"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
          <Text className="mb-1 text-xs text-gray-500">Password</Text>
          <TextInput
            className="h-10 text-base text-black"
            placeholder="••••••••"
            placeholderTextColor="#9ca3af"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
      </View>

      <View className="mt-4 flex-row justify-end">
        <TouchableOpacity>
          <Text className="text-sm font-medium text-black">Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        className="mt-8 rounded-2xl bg-black px-5 py-4 shadow-sm"
        onPress={() => router.push("/otp")}
      >
        <Text className="text-center text-base font-semibold text-white">Login</Text>
      </TouchableOpacity>

      <View className="mt-6 flex-row items-center justify-center">
        <View className="h-[1px] flex-1 bg-gray-200" />
        <Text className="mx-4 text-sm text-gray-500">Or continue with</Text>
        <View className="h-[1px] flex-1 bg-gray-200" />
      </View>

      <TouchableOpacity className="mt-6 flex-row items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-4">
        <Ionicons name="logo-apple" size={20} color="black" />
        <Text className="ml-2 text-base font-semibold text-black">Apple</Text>
      </TouchableOpacity>

      <View className="mt-auto flex-row justify-center mb-8">
        <Text className="text-gray-500">Don't have an account? </Text>
        <Link href="/signup" asChild>
          <TouchableOpacity>
            <Text className="font-semibold text-black">Sign Up</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View className="mb-8 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4">
        <Text className="text-sm text-gray-500">Need a quick test account?</Text>
        <Text className="mt-1 text-sm font-medium text-black">Email: test@alltoke.com</Text>
        <Text className="text-sm font-medium text-black">Password: 1234</Text>
      </View>
    </SafeAreaView>
  );
}
