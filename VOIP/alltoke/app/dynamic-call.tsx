import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function DynamicCallScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc] px-6 py-12">
      <View className="items-center justify-center mt-12">
        <View className="mb-6 h-32 w-32 items-center justify-center rounded-full bg-gray-200">
          <Text className="text-4xl font-bold text-gray-500">AJ</Text>
        </View>
        <Text className="text-2xl font-bold text-black">Alice Johnson</Text>
        <Text className="mt-2 text-sm text-gray-500">+1 202 555 0186</Text>
        <Text className="mt-2 text-base font-medium text-black">01:24</Text>
      </View>

      <View className="mt-16 flex-row flex-wrap justify-center gap-x-12 gap-y-10 px-6">
        {[
          { name: "Mute", icon: "mic-off-outline" },
          { name: "Keypad", icon: "keypad-outline" },
          { name: "Speaker", icon: "volume-high-outline" },
          { name: "Add Call", icon: "add-outline" },
          { name: "Hold", icon: "pause-outline" },
          { name: "Record", icon: "recording-outline" },
        ].map((btn) => (
          <TouchableOpacity key={btn.name} className="items-center">
            <View className="mb-2 h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100">
              <Ionicons name={btn.icon as any} size={28} color="black" />
            </View>
            <Text className="text-xs font-medium text-gray-600">{btn.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View className="mt-auto items-center pb-12">
        <TouchableOpacity className="h-20 w-20 items-center justify-center rounded-full bg-red-500 shadow-md">
          <Ionicons name="call" size={32} color="white" style={{ transform: [{ rotate: "135deg" }] }} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
