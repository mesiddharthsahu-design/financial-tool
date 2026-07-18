"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, Button, CircularProgress, Grid } from "@mui/material";
import { supabase } from "@/lib/supabaseClient";
import AppHeader from "../components/AppHeader";
import TransactionForm from "./components/TransactionForm";
import SpendingCharts from "./components/SpendingCharts";

type Transaction = {
  id: string;
  amount: number;
  category: string;
  note: string;
  date: string;
};

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const router = useRouter();

  const fetchTransactions = async () => {
    const { data } = await supabase
      .from("transactions")
      .select("*")
      .order("date", { ascending: false });
    setTransactions(data || []);
  };

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        router.push("/login");
        return;
      }
      setUserEmail(data.user.email || "");
      await fetchTransactions();
      setLoading(false);
    };
    init();
  }, [router]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  const total = transactions.reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <Box sx={{ backgroundColor: "#FAF9F6", minHeight: "100vh" }}>
      <AppHeader userEmail={userEmail} />

      <Box sx={{ padding: "40px" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 4,
          }}
        >
          <Typography variant="h4">Dashboard</Typography>
          <Button variant="contained" onClick={() => setFormOpen(true)}>
            + Add Transaction
          </Button>
        </Box>

        <Grid container spacing={3} sx={{ marginBottom: 5 }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Box
              sx={{
                padding: 3,
                backgroundColor: "#FFFFFF",
                border: "1px solid #E4E1D8",
                borderLeft: "3px solid #14213D",
              }}
            >
              <Typography variant="body2" sx={{ color: "#5C6470" }}>
                Total Spent
              </Typography>
              <Typography
                variant="h5"
                sx={{ fontFamily: "IBM Plex Mono, monospace", marginTop: 1 }}
              >
                ₹{total.toFixed(2)}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <SpendingCharts transactions={transactions} />
        <Typography variant="h6" sx={{ marginBottom: 2 }}>
          Recent Activity
        </Typography>

        <Box sx={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E1D8" }}>
          {transactions.length === 0 && (
            <Typography sx={{ padding: 3, color: "#5C6470" }}>
              No transactions yet — add your first one above.
            </Typography>
          )}
          {transactions.slice(0, 5).map((t, i) => (
            <Box
              key={t.id}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                padding: "14px 20px",
                borderBottom:
                  i !== transactions.length - 1 ? "1px solid #EFEDE6" : "none",
              }}
            >
              <Box>
                <Typography variant="body1">{t.category}</Typography>
                <Typography variant="body2" sx={{ color: "#5C6470" }}>
                  {t.note || "—"} · {t.date}
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontFamily: "IBM Plex Mono, monospace",
                  color: "#2F6846",
                  alignSelf: "center",
                }}
              >
                ₹{Number(t.amount).toFixed(2)}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <TransactionForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSaved={fetchTransactions}
      />
    </Box>
  );
}
