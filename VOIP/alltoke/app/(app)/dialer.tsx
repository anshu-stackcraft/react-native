import { useState } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const buttons = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

export default function DialerScreen() {
  const [number, setNumber] = useState("");
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc] px-6 py-8">
      <View className="mb-12 mt-10 items-center">
        <Text className="text-4xl font-semibold tracking-widest text-black">
          {number || "+1 202 555 0186"}
        </Text>
      </View>

      <View className="flex-1 items-center justify-center">
        <View className="w-full flex-row flex-wrap justify-between gap-y-6 px-4">
          {buttons.map((item) => (
            <TouchableOpacity
              key={item}
              className="h-20 w-[30%] items-center justify-center rounded-full bg-white shadow-sm border border-gray-100"
              onPress={() => setNumber((prev) => prev + item)}
            >
              <Text className="text-3xl font-medium text-black">{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="mt-12 w-full flex-row items-center justify-between px-10">
          <TouchableOpacity className="h-14 w-14 items-center justify-center">
            {/* Empty space to align the call button */}
          </TouchableOpacity>

          <TouchableOpacity
            className="h-20 w-20 items-center justify-center rounded-full bg-black shadow-md"
            onPress={() => router.push("/calls/call-progress")}
          >
            <Ionicons name="call" size={32} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            className="h-14 w-14 items-center justify-center"
            onPress={() => setNumber((prev) => prev.slice(0, -1))}
          >
            <Ionicons name="backspace-outline" size={28} color="black" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
