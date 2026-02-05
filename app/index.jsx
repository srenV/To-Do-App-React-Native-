import { View } from "react-native";
import { TodoProvider } from "../context/TodoContext.jsx";
import { Main } from "./layout/Main.jsx";

export default function Home() {
  return (
    <TodoProvider>
      <View className="flex-1 bg-gray-500">
        <Main />
      </View>
    </TodoProvider>
  );
}
