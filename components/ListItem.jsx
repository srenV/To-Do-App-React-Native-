import { Animated, Pressable, Text, TextInput, View } from "react-native";
// Lucide-react für Native nutzen wir meistens via 'lucide-react-native'
import { ArchiveRestore, Badge, BadgeCheck, Trash2 } from "lucide-react-native";
import { useEffect, useState } from "react";
import { useTodoContext } from "../context/TodoContext";

export const ListItem = ({ item }) => {
  const {
    handleDelete,
    handleChecked,
    handleEdit,
    editId,
    setEditId,
    filterValue,
    handleRestore,
  } = useTodoContext();
  const isEditing = editId === item.id;
  const [draft, setDraft] = useState(item.text); // saves the current text of the entry and keeps track of any changes, if it changes pass it to the handle edit

  useEffect(() => {
    if (isEditing) setDraft(item.text);
  }, [isEditing, item.text]);

  return (
    <Animated.View className="flex-row justify-between items-center gap-4 py-2 px-2 z-10">
      <View className="flex-row items-center gap-4 flex-1">
        {/* Checkbox Button */}
        <Pressable
          onPress={() => handleChecked(item.id)}
          style={({ pressed }) => ({
            opacity: pressed ? 0.5 : 1,
            transform: [{ scale: pressed ? 0.9 : 1 }],
          })}
        >
          {item.checked ? (
            <BadgeCheck size={28} color="#86efac" />
          ) : (
            <Badge size={30} color="#9ca3af" />
          )}
        </Pressable>

        {/* replacement for the editable p tag in the react version
            changes the Text in a TextInput if editing != null  */}
        {isEditing ? (
          <TextInput
            className="text-gray-300 flex-1 p-1 bg-gray-800 rounded-lg text-lg"
            value={draft}
            onChangeText={setDraft}
            autoFocus
            // using onSubmitEditing instead of onKeyDown to keep track of the input
            onSubmitEditing={() => {
              // draft contains the actual text content
              handleEdit(null, item.id, draft);
              setEditId(null);
            }}
            onBlur={() => {
              handleEdit(null, item.id, draft);
              setEditId(null);
            }}
          />
        ) : (
          <Text
            className={`text-gray-300 flex-1 text-2xl ${item.checked ? "line-through opacity-50" : ""}`}
            onPress={() => setEditId(item.id)}
          >
            {item.text}
          </Text>
        )}
      </View>

      {/* Action Buttons */}
      <View className="flex-row gap-4 items-center">
        {filterValue === "deleted" && (
          <Pressable
            onPress={() => handleRestore(item.id)}
            style={({ pressed }) => ({
              opacity: pressed ? 0.5 : 1,
              transform: [{ scale: pressed ? 0.9 : 1 }],
            })}
          >
            <ArchiveRestore size={24} color="#9ca3af" />
          </Pressable>
        )}
        <Pressable
          onPress={() => handleDelete(item.id)}
          style={({ pressed }) => ({
            opacity: pressed ? 0.5 : 1,
            transform: [{ scale: pressed ? 0.9 : 1 }],
          })}
        >
          <Trash2 size={30} color="gray" />
        </Pressable>
      </View>
    </Animated.View>
  );
};
