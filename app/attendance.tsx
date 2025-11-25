import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { api } from "../services/api";
import { useAuth } from "./_layout";

export default function AttendanceScreen() {
  const router = useRouter();
  const { token, setToken } = useAuth();

  const [lastMessage, setLastMessage] = useState("");
  const [loadingIn, setLoadingIn] = useState(false);
  const [loadingOut, setLoadingOut] = useState(false);

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/json",
  };

  const handleClockIn = async () => {
    try {
      setLoadingIn(true);
      const res = await api.post("/clock-in", {}, { headers });
      setLastMessage(res.data?.message ?? "Clock in done.");
    } catch (err: any) {
      console.log("Clock in error:", err.response?.data || err.message);
      Alert.alert(
        "Clock In Failed",
        err.response?.data?.message || "Something went wrong."
      );
    } finally {
      setLoadingIn(false);
    }
  };

  const handleClockOut = async () => {
    try {
      setLoadingOut(true);
      const res = await api.post("/clock-out", {}, { headers });
      setLastMessage(res.data?.message ?? "Clock out done.");
    } catch (err: any) {
      console.log("Clock out error:", err.response?.data || err.message);
      Alert.alert(
        "Clock Out Failed",
        err.response?.data?.message || "Something went wrong."
      );
    } finally {
      setLoadingOut(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Today Attendance</Text>

        <TouchableOpacity
          style={[styles.buttonGreen, loadingIn && styles.buttonDisabled]}
          onPress={handleClockIn}
          disabled={loadingIn}
        >
          <Text style={styles.btnText}>
            {loadingIn ? "Clocking In..." : "Clock In"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.buttonOrange, loadingOut && styles.buttonDisabled]}
          onPress={handleClockOut}
          disabled={loadingOut}
        >
          <Text style={styles.btnText}>
            {loadingOut ? "Clocking Out..." : "Clock Out"}
          </Text>
        </TouchableOpacity>

        {lastMessage ? <Text style={styles.message}>{lastMessage}</Text> : null}

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => router.push("/history")}
        >
          <Text style={styles.linkText}>View Attendance History →</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logout} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
  },
  buttonGreen: {
    backgroundColor: "#16a34a",
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  buttonOrange: {
    backgroundColor: "#ea580c",
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  btnText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  message: {
    marginTop: 12,
    textAlign: "center",
  },
  linkButton: {
    marginTop: 16,
  },
  linkText: {
    textAlign: "center",
    color: "#2563eb",
  },
  logout: {
    marginTop: 24,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
  },
  logoutText: {
    textAlign: "center",
    color: "#4b5563",
  },
});
