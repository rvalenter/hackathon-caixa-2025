import { Colors } from "@/src/constants/Colors";
import { useFonts } from "expo-font";
import { Link, LinkProps } from "expo-router";
import React, { ReactNode, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type VariantType = 'primary' | 'default' | 'link';

interface DefaultLinkComponentProps extends LinkProps {
  children: ReactNode;
  variant?: VariantType;
}

export default function DefaultLinkComponent({
  children,
  variant = 'primary',
  ...props
}: DefaultLinkComponentProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [fontsLoaded] = useFonts({
    RobotoLight: require("@/assets/fonts/Roboto-Light.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <View>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={() => setIsHovered(true)}
        onPressOut={() => setIsHovered(false)}
        style={{ display: "flex" }}
      >
        <Link {...props}>
          <Text
            style={[
              styles.link,
              { color: Colors[variant].color },
              isHovered && {
                textDecorationLine: "underline",
                color: Colors[variant].hover,
              },
            ]}
          >
            {children}
          </Text>
        </Link>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  link: {
    fontSize: 16,
    color: "#fff",
    fontFamily: "RobotoLight",
  },
});
