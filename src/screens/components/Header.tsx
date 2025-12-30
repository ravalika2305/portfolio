import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation, DrawerActions } from "@react-navigation/native";

export default function CommonHeader({ title }: { title: string }) {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView>
      <View style={styles.topBar}>

        {/* MENU */}
        <TouchableOpacity
          style={styles.iconCircle}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          activeOpacity={0.8}
        >
          <Ionicons name="menu" size={22} color="#1E2A78" />
        </TouchableOpacity>

        {/* TITLE */}
        <Text style={styles.header}>{title}</Text>

        {/* NOTIFICATION */}
        <TouchableOpacity style={styles.iconCircle} activeOpacity={0.8}>
          <Ionicons name="notifications" size={22} color="#1E2A78" />
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});
