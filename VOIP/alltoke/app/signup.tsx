import { useState } from "react";
import { Link, useRouter } from "expo-router";
import { SafeAreaView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignupScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white px-6 py-8">
      <View className="mb-10 mt-12">
        <Text className="text-3xl font-bold text-black">Create Account</Text>
        <Text className="mt-2 text-base text-gray-500">Sign up to get started</Text>
      </View>

      <View className="space-y-4">
        {[
          { label: "Full Name", value: name, setter: setName, placeholder: "John Doe" },
          { label: "Email", value: email, setter: setEmail, placeholder: "you@example.com", keyboardType: "email-address" },
          { label: "Phone Number", value: phone, setter: setPhone, placeholder: "+1 202 555 0186", keyboardType: "phone-pad" },
          { label: "Password", value: password, setter: setPassword, placeholder: "••••••••", secure: true },
        ].map(({ label, value, setter, placeholder, keyboardType, secure }) => (
          <View key={label} className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
            <Text className="mb-1 text-xs text-gray-500">{label}</Text>
            <TextInput
              className="h-10 text-base text-black"
              placeholder={placeholder}
              placeholderTextColor="#9ca3af"
              value={value}
              onChangeText={setter}
              keyboardType={keyboardType as any}
              secureTextEntry={secure}
            />
          </View>
        ))}
      </View>

      <TouchableOpacity
        className="mt-8 rounded-2xl bg-black px-5 py-4 shadow-sm"
        onPress={() => router.push("/otp")}
      >
        <Text className="text-center text-base font-semibold text-white">Sign Up</Text>
      </TouchableOpacity>

      <View className="mt-auto flex-row justify-center mb-8">
        <Text className="text-gray-500">Already have an account? </Text>
        <Link href="/login" asChild>
          <TouchableOpacity>
            <Text className="font-semibold text-black">Login</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}
