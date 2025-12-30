import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  Linking,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { BarChart } from "react-native-chart-kit";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import MetricCard from "./components/MetricCard";


const screenWidth = Dimensions.get("window").width;

export default function PortfolioScreen() {
  const navigation = useNavigation<any>();

  const [view, setView] = useState<"Weekly" | "Monthly">("Weekly");
  const [selectedMonth, setSelectedMonth] = useState("January");
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);

  const months = ["January", "February", "March", "April", "May"];
  const members = [
  "Arjun",
  "Meera",
  "Rahul",
  "Kiran",
  "Varun",
  "Sneha",
  "Ajay",
  "Divya",
  "Sameer",
  "Neha",
];

const memberChartData: Record<string, number[]> = {
  Arjun: [12, 14, 16, 18],
  Meera: [10, 13, 15, 17],
  Rahul: [14, 12, 18, 20],
  Kiran: [11, 14, 17, 19],
  Varun: [9, 12, 14, 16],
  Sneha: [13, 15, 18, 21],
  Ajay: [8, 10, 12, 14],
  Divya: [14, 16, 19, 22],
  Sameer: [12, 15, 17, 20],
  Neha: [11, 13, 16, 18],
};

const [selectedMember, setSelectedMember] = useState("Arjun");
const [showMemberDropdown, setShowMemberDropdown] = useState(false);


  /* 🔽 DOWNLOAD HANDLER */
  const handleSummaryDownload = () => {
    Alert.alert(
      "Download 20-Days Summary",
      "Choose file format",
      [
        {
          text: "PDF",
          onPress: () =>
            Linking.openURL("https://your-api.com/summary/20days.pdf"),
        },
        {
          text: "Excel",
          onPress: () =>
            Linking.openURL("https://your-api.com/summary/20days.xlsx"),
        },
        {
          text: "Word",
          onPress: () =>
            Linking.openURL("https://your-api.com/summary/20days.docx"),
        },
        { text: "Cancel", style: "cancel" },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
      {/* 🔴 HEADER */}
      <LinearGradient
  colors={["#FF234C", "#1E2A78"]}
  start={{ x: 0, y: 0 }}
  end={{ x: 0.8 ,y: 0.8 }}
  style={styles.headerBg}
>

        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={() =>
              navigation.dispatch(DrawerActions.openDrawer())
            }
          >
            <Ionicons name="menu" size={22} color="#1E2A78" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Portfolio</Text>

          <TouchableOpacity style={styles.iconCircle}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#1E2A78"
            />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* ⚪ MAIN CARD */}
      <View style={styles.mainCard}>
        {/* TOP METRICS */}
        <View style={styles.row}>
          <MetricCard
            title="RETURN RATE"
            value="+18.5%"
            valueColor="#0DBB51"
          />
          <MetricCard
            title="DIVERSIFICATION SCORE"
            value="9.2/10"
            valueColor="#0DBB51"
          />
        </View>


        {/* USER SELECTOR */}
<View style={styles.userSelectorWrapper}>
  <LinearGradient
    colors={["#FF2E4C", "#1E2A78"]}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={styles.userGradientBorder}
  >
    <TouchableOpacity
      style={styles.userInner}
      onPress={() =>
        setShowMemberDropdown(!showMemberDropdown)
      }
      activeOpacity={0.8}
    >
      <Ionicons name="person" size={18} color="#1E2A78" />
      <Text style={styles.userName}>
        {selectedMember}
      </Text>
      <Ionicons
        name="chevron-down"
        size={18}
        color="#1E2A78"
      />
    </TouchableOpacity>
  </LinearGradient>

  {/* DROPDOWN */}
  {showMemberDropdown && (
    <View style={styles.memberDropdown}>
      {members.map((name) => (
        <TouchableOpacity
          key={name}
          style={styles.memberItem}
          onPress={() => {
            setSelectedMember(name);
            setShowMemberDropdown(false);
          }}
        >
          <Text style={styles.memberText}>{name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )}
</View>

        
        {/* TOGGLE ROW */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[
              styles.toggleBtn,
              view === "Weekly" && styles.activeToggle,
            ]}
            onPress={() => {
              setView("Weekly");
              setShowMonthDropdown(false);
            }}
          >
            <Text
              style={[
                styles.toggleText,
                view === "Weekly" && { color: "#fff" },
              ]}
            >
              Weekly View
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleBtn,
              view === "Monthly" && styles.activeToggle,
            ]}
            onPress={() => setView("Monthly")}
          >
            <Text
              style={[
                styles.toggleText,
                view === "Monthly" && { color: "#fff" },
              ]}
            >
              Monthly View
            </Text>
          </TouchableOpacity>

          {/* MONTH DROPDOWN */}
          <View style={styles.monthWrapper}>
            <TouchableOpacity
              style={styles.monthBox}
              onPress={() =>
                setShowMonthDropdown(!showMonthDropdown)
              }
            >
              <Text style={styles.monthText}>
                {selectedMonth}
              </Text>
              <Ionicons
                name="chevron-down"
                size={14}
                color="#1E2A78"
              />
            </TouchableOpacity>

            {showMonthDropdown && (
              <View style={styles.monthDropdown}>
                {months.map((month) => (
                  <TouchableOpacity
                    key={month}
                    style={styles.monthItem}
                    onPress={() => {
                      setSelectedMonth(month);
                      setShowMonthDropdown(false);
                    }}
                  >
                    <Text style={styles.monthItemText}>
                      {month}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* CHART */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>
            20 Days Performance Overview
          </Text>

          <BarChart
                      data={{
                       labels: ["WEEK 1", "WEEK 2", "WEEK 3", "WEEK 4"],
                            datasets: [
                        {
                      data: memberChartData[selectedMember],
                               },
                            ],
                         }}
                       width={screenWidth - 72}
                      height={200}
                       fromZero
                      withInnerLines={false}
                     showValuesOnTopOfBars
                      yAxisLabel="" 
                      yAxisSuffix="%"
                      chartConfig={{
                      backgroundGradientFrom: "#021b2d",
                      backgroundGradientTo: "#021b2d",
                      decimalPlaces: 0,
                      barPercentage: 0.55,
                      color: () => "#19D796",
                     labelColor: () => "#FFFFFF",
                        }}
              style={{ borderRadius: 18 }}
           />
         </View>

        {/* ⬇️ DOWNLOAD BUTTON */}
        <TouchableOpacity
          style={styles.summaryBtn}
          onPress={handleSummaryDownload}
        >
          <Text style={styles.summaryText}>
            20-Days Summary
          </Text>
          <Ionicons
            name="download-outline"
            size={18}
            color="#fff"
          />
        </TouchableOpacity>

        {/* BOTTOM CARDS */}
        <View style={styles.rowBottom}>
          <BottomCard
             title="Capital Amount"
            value="₹1,00,000"
            bg="#F5F1FF"
             border="#6C63FF"
          />
          <BottomCard
            title="Total P&L"
            value="₹65,000"
            bg="#FFECEE"
            border="#0DBB51"
            valueColor="#0DBB51"
          />
        </View>
      </View>
      
    </SafeAreaView>
  );
}

/* ---------------- COMPONENTS ---------------- */



function BottomCard({
  title,
  value,
  valueColor = "#000000ff",
}: any) {
  return (
    <LinearGradient
      colors={["#FF2E4C", "#1E2A78"]}   // 🔥 BORDER GRADIENT
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.bottomCardBorder}
    >
      <LinearGradient
        colors={["#fcbdcbff", "#bbc8ffff"]} // 🌸 INNER GRADIENT (IMPORTANT)
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.bottomCardInner}
      >
        <Text style={styles.bottomTitle}>{title}</Text>
        <Text style={[styles.bottomValue, { color: valueColor }]}>
          {value}
        </Text>
      </LinearGradient>
    </LinearGradient>
  );
}


/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  headerBg: {
    height: 270,
    borderBottomLeftRadius: 140,
    borderBottomRightRadius: 140,
  },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: "#fff",
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },
  mainCard: {
    backgroundColor: "#fff",
    marginHorizontal: 3,
    padding: 20,
    paddingBottom: 60,
    borderRadius: 36,
    marginTop: -150,
    elevation: 14,
    flex: 0,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metricCard: {
    width: "47%",
    borderRadius: 16,
    paddingVertical: 15,
    borderWidth: 1.5,
    borderColor: "#FF2E4C",
    alignItems: "center",
  },
  metricTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E2A78",
  },
  metricValue: {
    fontSize: 22,
    fontWeight: "800",
    marginTop: 1
  },
  selector: {
    marginTop: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4DDE7",
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  selectorText: {
    flex: 1,
    marginLeft: 10,
    fontWeight: "600",
    color: "#1E2A78",
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  toggleBtn: {
    width: "28%",
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },
  activeToggle: {
    backgroundColor: "#1E2A78",
    borderColor: "#1E2A78",
  },
  toggleText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
  },

  userGradientBorder: {
  borderRadius: 18,
  padding: 1.5,
  width: "85%",
  
},
userSelectorWrapper: {
  alignItems: "center",   // centers horizontally
  marginTop: 18,
},


userInner: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#F6DCE4",
  borderRadius: 16,
  paddingVertical: 12,
  paddingHorizontal: 18,
  height:42,
},

userName: {
  flex: 1,
  marginLeft: 10,
  fontWeight: "700",
  color: "#1E2A78",
  fontSize: 14,
},

memberDropdown: {
  position: "absolute",
  top: 60,
  width: "100%",
  backgroundColor: "#fff",
  borderRadius: 16,
  elevation: 10,
  zIndex: 100,
},

memberItem: {
  paddingVertical: 12,
  paddingHorizontal: 16,
  borderBottomWidth: 1,
  borderBottomColor: "#eee",
},

memberText: {
  fontSize: 14,
  fontWeight: "600",
  color: "#1E2A78",
},

  monthWrapper: {
    width: "30%",
  },
  monthBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#1E2A78",
  },
  monthText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1E2A78",
  },
  monthDropdown: {
    position: "absolute",
    top: 42,
    width: "100%",
    backgroundColor: "#fff",
    zIndex: 100,      
    elevation: 100, 
  },
  monthItem: {
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  monthItemText: {
    fontSize: 12,
    color: "#1E2A78",
  },
 chartCard: {
  backgroundColor: "#021b2d",
  borderRadius: 20,
  paddingTop: 20,
  paddingBottom: 10,
  paddingHorizontal: 10,
  marginTop: 18,
},

  chartTitle: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    marginBottom: 10,
  },
  summaryBtn: {
    marginTop: 16,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E2A78",
    paddingVertical: 9,
    paddingHorizontal: 27,
    borderRadius: 15,
    /* ✅ WHITE BORDER */
    borderWidth: 1.5,
    borderColor: "#FFFFFF",

    /* ✅ ANDROID SHADOW ONLY */
    elevation: 10,
  },

  summaryText: {
    color: "#fff",
    fontWeight: "600",
    marginRight: 6,
  },
  rowBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  bottomCardBorder: {
  width: "48%",
  borderRadius: 10,
  padding: 1.5,              // 👈 thickness of gradient border
},
  bottomCard: {
    width: "47%",
    borderRadius: 10,
    padding: 16,
    borderWidth: 1.5,
  },
  
bottomCardInner: {
  borderRadius: 9,
  paddingVertical: 18,
  paddingHorizontal: 14,
  alignItems: "center",    // ✅ CENTER ALIGN
  justifyContent: "center",
},
  bottomTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E2A78",
    marginBottom:6,
  },
  bottomValue: {
    fontSize: 20,
    fontWeight: "800",
    marginTop: 6,
  },
});
