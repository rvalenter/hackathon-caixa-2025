import { Colors } from "@/src/constants/Colors";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type VariantType = keyof typeof Colors;

interface ButtonComponentProps {
  variant?: VariantType;
  text?: string;
  onPress?: () => void;
}

export default function ButtonComponent({
  variant = "primary",
  text = "Default Button",
  onPress
}: ButtonComponentProps) {
  return (
    <TouchableOpacity
      style={[style.button, { backgroundColor: Colors[variant].background }]}
      onPress={onPress}
    >
      <Text
        style={[
          style.buttonText,
          {
            color:
              "color" in Colors[variant]
                ? (Colors[variant] as { color: string }).color
                : "#000",
          },
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
}

const style = StyleSheet.create({
  button: {
    borderRadius: 15,
    paddingHorizontal: 7,
    paddingVertical: 10,
    boxShadow: `5px 5px 7px -6px rgba(0,0,0,0.3)`,
    margin: 4,
    flexGrow: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
