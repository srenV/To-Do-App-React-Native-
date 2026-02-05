import { Picker } from "@react-native-picker/picker";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useTodoContext } from "../context/TodoContext";
import { DiamondPlus, TrashIcon } from "lucide-react-native";

export const Form = () => {
  const {
    text,
    setText,
    handleAdd,
    handleFilter,
    handleDeleteChecked,
    filterValue,
  } = useTodoContext();

  return (
    <View className="w-full mx-auto flex flex-col gap-2 justify-center items-center bg-gray-800/80 p-3 rounded-3xl shadow-xs border-b-4 border-gray-700">
      <TextInput
        placeholder="Got something to do?"
        placeholderTextColor="#9ca3af"
        value={text}
        multiline
        rows={1}
        onChangeText={(value) => setText(value)}
        className="p-2 text-lg rounded-xl w-full bg-gray text-gray-300 font-bold h-auto"
      />

      <View className="items-center flex flex-row gap-5 px-2 w-full justify-between">
        <TouchableOpacity
          onPress={() => handleDeleteChecked()}
          className="flex flex-row items-center gap-3"
        >
          <Text className=""><TrashIcon color={"gray"} size={35}/></Text>
          <Text className="text-gray-300 font-bold">Delete selected</Text>
        </TouchableOpacity>
        <View className="items-center flex flex-row gap-3">
          <Picker
            selectedValue={filterValue}
            onValueChange={(value) => handleFilter(value)}
            style={{ width: 90, color: "white" }}
            className="bg-gray-700 p-2 rounded-lg"
          >
            <Picker.Item label="All" value="all" />
            <Picker.Item label="Done" value="checked" />
            <Picker.Item label="Deleted" value="deleted" />
          </Picker>
          <TouchableOpacity onPress={() => handleAdd(text)}>
            <Text className="text-green-400 text-2xl"><DiamondPlus className="" color={"gray"} size={40}/></Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
