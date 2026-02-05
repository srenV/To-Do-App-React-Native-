import { Github, Linkedin } from "lucide-react-native";
import { Linking, Text, TouchableOpacity, View } from "react-native";

export const Header = () => {
  return (
    <View className="flex flex-row px-2 justify-between text-sm w-full">
      <View className="flaex gap-5 flex-row">
        <TouchableOpacity
          onPress={() => Linking.openURL("https://github.com/srenV")}
        >
          <Text className="text-gray-300"><Github/></Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            Linking.openURL("https://www.linkedin.com/in/soren-timo-voigt/")
          }
        >
          <Text className="text-gray-300"><Linkedin/></Text>
        </TouchableOpacity>
      </View>
      <View></View>
      <View className="flex gap-5 flex-row">
        <TouchableOpacity
          onPress={() => Linking.openURL("https://srenv.vercel.app/impressum")}
        >
          <Text className="text-gray-300">Impressum</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => Linking.openURL("https://srenv.vercel.app/legal")}
        >
          <Text className="text-gray-300">Privacy Policy</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
