import { Colors } from "@/src/constants/Colors";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type VariantType = keyof typeof Colors;

interface ButtonSmallComponentProps {
  text: string;
  variant?: VariantType;
  onPress: () => void;
}

export default function ButtonSmallComponent({
  text,
  variant = "primary",
  onPress,
}: ButtonSmallComponentProps) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: Colors[variant].background }]}
      onPress={onPress}
    >
      <Text style={[
        styles.buttonText,
        { color: (Colors[variant] as any).color ?? Colors.primary.color }
      ]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    marginTop: 10,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#b5b8c3ff"
  },
  buttonText: {
    color: Colors.primary.color,
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },
});
