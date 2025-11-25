import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { api } from "../services/api";
import { useAuth } from "./_layout";

type AttendanceItem = {
  id: number;
  date: string;
  clock_in: string | null;
  clock_out: string | null;
};

const formatTime = (iso: string | null) => {
  if (!iso) return "-";

  return new Date(iso).toLocaleTimeString("en-MY", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kuala_Lumpur",
  });
};

const formatDate = (iso: string) => {
  return new Date(iso).toLocaleDateString("en-MY", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Kuala_Lumpur",
  });
};

export default function HistoryScreen() {
  const { token } = useAuth();
  const [records, setRecords] = useState<AttendanceItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await api.get("/history", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        setRecords(res.data?.data ?? []);
      } catch (err: any) {
        console.log("History error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!records.length) {
    return (
      <View style={styles.center}>
        <Text>No attendance records yet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={records}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.date}>{formatDate(item.date)}</Text>
            <Text style={styles.time}>In: {formatTime(item.clock_in)}</Text>
            <Text style={styles.time}>Out: {formatTime(item.clock_out)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { flex: 1, padding: 16, backgroundColor: "#f3f4f6" },
  item: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  date: { fontSize: 16, fontWeight: "700" },
  time: { fontSize: 14, marginTop: 4 },
});
