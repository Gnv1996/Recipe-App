import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default function Loader() {
  const scaleAnim1 = useRef(new Animated.Value(0)).current;
  const scaleAnim2 = useRef(new Animated.Value(0)).current;
  const scaleAnim3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (anim, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, { toValue: 1, duration: 600, delay, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0, duration: 600, useNativeDriver: true }),
        ])
      ).start();
    };

    animate(scaleAnim1, 0);
    animate(scaleAnim2, 200);
    animate(scaleAnim3, 400);
  }, []);

  const bubbleStyle = (anim) => ({
    transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1.2] }) }],
    opacity: anim.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] }),
  });

  return (
    <View style={styles.loaderContainer}>
      <Animated.View style={[styles.bubble, bubbleStyle(scaleAnim1)]} />
      <Animated.View style={[styles.bubble, bubbleStyle(scaleAnim2)]} />
      <Animated.View style={[styles.bubble, bubbleStyle(scaleAnim3)]} />
    </View>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    position: "absolute",
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.6)",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 16,
    zIndex: 10,
  },
  bubble: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FF5722",
  },
});
