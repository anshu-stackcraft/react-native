import { useState, useRef } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function OtpScreen() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputs = useRef<TextInput[]>([]);
  const router = useRouter();

  const handleTextChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white px-6 py-8">
      <View className="mb-10 mt-12 items-center">
        <Text className="text-3xl font-bold text-black">Verify Your Number</Text>
        <Text className="mt-4 text-center text-base text-gray-500">
          Enter the 6-digit code sent to{"\n"}+1 202 555 0186
        </Text>
      </View>

      <View className="mb-8 mt-6 flex-row justify-between px-2">
        {code.map((digit, index) => (
          <View
            key={index}
            className="h-14 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm"
          >
            <TextInput
              ref={(ref) => (inputs.current[index] = ref!)}
              className="text-center text-2xl font-semibold text-black w-full h-full"
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleTextChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
            />
          </View>
        ))}
      </View>

      <Text className="text-center text-sm font-medium text-gray-500">
        Resend code in <Text className="text-black">00:38</Text>
      </Text>

      <TouchableOpacity
        className="mt-8 rounded-2xl bg-black px-5 py-4 shadow-sm"
        onPress={() => router.replace("/home")}
      >
        <Text className="text-center text-base font-semibold text-white">Verify</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
