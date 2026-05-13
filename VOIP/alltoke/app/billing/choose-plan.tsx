import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";

const plans = [
  { name: "Monthly", price: "$4.99", description: "Renew every month" },
  { name: "Quarterly", price: "$13.99", description: "Renew every 3 months" },
  { name: "Yearly", price: "$49.99", description: "Renew every year" },
];

export default function ChoosePlanScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <Text className="mb-6 text-4xl font-bold text-white">Choose your plan</Text>
      <ScrollView className="space-y-4">
        {plans.map((plan) => (
          <View key={plan.name} className="rounded-3xl bg-slate-900 px-5 py-5">
            <Text className="text-xl font-semibold text-white">{plan.name}</Text>
            <Text className="mt-2 text-slate-400">{plan.description}</Text>
            <Text className="mt-4 text-3xl font-bold text-cyan-400">{plan.price}</Text>
          </View>
        ))}
      </ScrollView>
      <TouchableOpacity className="mt-6 rounded-3xl bg-cyan-500 px-6 py-4">
        <Text className="text-center text-base font-semibold text-slate-950">Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
