import { Link } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function OnboardingOne() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-10">
      <View className="flex-1 items-center justify-center text-center">
        <View className="mb-10 h-56 w-56 items-center justify-center rounded-full bg-white/10">
          <Text className="text-6xl text-white">📞</Text>
        </View>
        <Text className="text-4xl font-bold text-white">Crystal clear calls</Text>
        <Text className="mt-4 text-center text-base text-slate-300">High-quality VOIP calling anytime, anywhere with secure global coverage.</Text>
      </View>

      <View className="space-y-4">
        <Link href="/onboarding/2" asChild>
          <TouchableOpacity className="rounded-3xl bg-cyan-500 px-6 py-4">
            <Text className="text-center text-base font-semibold text-slate-950">Next</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}
