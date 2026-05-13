import { useRouter } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function IncomingCallScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-10">
      <View className="flex-1 items-center justify-center">
        <View className="mb-8 h-36 w-36 items-center justify-center rounded-full bg-white/10">
          <Text className="text-6xl text-white">📞</Text>
        </View>
        <Text className="text-xl font-semibold text-slate-300">Incoming call</Text>
        <Text className="mt-2 text-3xl font-bold text-white">Robert Smith</Text>
        <Text className="mt-1 text-slate-400">+1 202 555 0123</Text>
      </View>

      <View className="flex-row items-center justify-between gap-4">
        <TouchableOpacity className="flex-1 rounded-3xl bg-red-600 px-5 py-4">
          <Text className="text-center text-base font-semibold text-white">Decline</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="flex-1 rounded-3xl bg-cyan-500 px-5 py-4"
          onPress={() => router.push("/calls/call-progress")}
        >
          <Text className="text-center text-base font-semibold text-slate-950">Accept</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
