"use client";
import { Box, Typography, Grid } from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

type Transaction = {
  amount: number;
  category: string;
  date: string;
};

const COLORS = [
  "#14213D",
  "#C9A227",
  "#2F6846",
  "#9B2C2C",
  "#5C6470",
  "#8896A5",
  "#D9C36A",
];

export default function SpendingCharts({
  transactions,
}: {
  transactions: Transaction[];
}) {
  // Group by category for pie chart
  const categoryMap: Record<string, number> = {};
  transactions.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + Number(t.amount);
  });
  const pieData = Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value,
  }));

  // Group by date for line chart
  const dateMap: Record<string, number> = {};
  transactions.forEach((t) => {
    dateMap[t.date] = (dateMap[t.date] || 0) + Number(t.amount);
  });
  const lineData = Object.entries(dateMap)
    .map(([date, amount]) => ({ date, amount }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (transactions.length === 0) {
    return null;
  }

  return (
    <Grid container spacing={3} sx={{ mb: 5 }}>
      <Grid size={{ xs: 12, sm: 4 }}>
        <Box
          sx={{
            padding: 3,
            backgroundColor: "#FFFFFF",
            border: "1px solid #E4E1D8",
            height: 320,
          }}
        >
          <Typography variant="h6" sx={{ marginBottom: 2 }}>
            Spending by Category
          </Typography>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                // label={(entry: { name: unknown }) => entry.name}
                label={({ name }) => String(name)}
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${Number(value).toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <Box
          sx={{
            padding: 3,
            backgroundColor: "#FFFFFF",
            border: "1px solid #E4E1D8",
            height: 320,
          }}
        >
          <Typography variant="h6" sx={{ marginBottom: 2 }}>
            Spending Over Time
          </Typography>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={lineData}>
              <CartesianGrid stroke="#EFEDE6" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(value) => `₹${Number(value).toFixed(2)}`} />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#14213D"
                strokeWidth={2}
                dot={{ fill: "#C9A227" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </Grid>
    </Grid>
  );
}
