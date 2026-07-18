"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  IconButton,
} from "@mui/material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { supabase } from "@/lib/supabaseClient";
import AppHeader from "../components/AppHeader";
import TransactionForm from "../dashboard/components/TransactionForm";

type Transaction = {
  id: string;
  amount: number;
  category: string;
  note: string;
  date: string;
};

export default function TransactionsPage() {
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const router = useRouter();

  const fetchAll = async () => {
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
      await fetchAll();
      setLoading(false);
    };
    init();
  }, [router]);

  const handleDelete = async (id: string) => {
    await supabase.from("transactions").delete().eq("id", id);
    fetchAll();
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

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
          <Typography variant="h4">All Transactions</Typography>
          <Button variant="contained" onClick={() => setFormOpen(true)}>
            + Add Transaction
          </Button>
        </Box>

        <Box sx={{ backgroundColor: "#FFFFFF", border: "1px solid #E4E1D8" }}>
          {transactions.length === 0 && (
            <Typography sx={{ padding: 3, color: "#5C6470" }}>
              No transactions yet.
            </Typography>
          )}
          {transactions.map((t, i) => (
            <Box
              key={t.id}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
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
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Typography
                  sx={{
                    fontFamily: "IBM Plex Mono, monospace",
                    color: "#2F6846",
                  }}
                >
                  ₹{Number(t.amount).toFixed(2)}
                </Typography>
                <IconButton size="small" onClick={() => handleDelete(t.id)}>
                  <DeleteOutlinedIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <TransactionForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSaved={fetchAll}
      />
    </Box>
  );
}
