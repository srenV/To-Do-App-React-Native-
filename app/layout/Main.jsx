import { BadgeCheck } from "lucide-react-native";
import { useEffect, useState } from "react";
import { FlatList, Keyboard, Platform, View } from "react-native";
import Animated, {
  FadeIn,
  FadeInLeft,
  FadeOut,
  FadeOutRight,
  LinearTransition,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { Form } from "../../components/Form.jsx";
import { ListItem } from "../../components/ListItem.jsx";
import { useTodoContext } from "../../context/TodoContext.jsx";
import { Header } from "./Header.jsx";

export const Main = () => {
  const { filtered } = useTodoContext();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      (e) => setKeyboardHeight(e.endCoordinates.height),
    );
    const hideSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => setKeyboardHeight(0),
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <SafeAreaView
      className={`flex-1 w-full`}
    >
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: "center",
          alignItems: "center",
          zIndex: 0,
        }}
      >
      <BadgeCheck color={`gray`} size={150} />
      </Animated.View>
      <View className="w-full flex-1  flex-col items-stretch">
        <Header />
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id.toString()}
          className="flex-1 w-full p-2"
          contentContainerClassName="gap-2 pb-4 w-full"
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Animated.View
              entering={FadeInLeft.duration(500)}
              exiting={FadeOutRight.duration(500)}
              layout={LinearTransition.springify()}
              className="p-2 border rounded-lg shadow-xl bg-gray-700/75 border-gray-600 w-full"
            >
              <ListItem item={item} />
            </Animated.View>
          )}
        />
        <View className="w-full p-3" style={{ marginBottom: keyboardHeight }}>
          <Form />
        </View>
      </View>
    </SafeAreaView>
  );
};
