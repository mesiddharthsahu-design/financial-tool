"use client";
import { Box, Typography, Button } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function AppHeader({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const navLink = (href: string, label: string) => (
    <Link href={href} style={{ textDecoration: "none" }}>
      <Typography
        sx={{
          color: pathname === href ? "#14213D" : "#5C6470",
          fontWeight: pathname === href ? 600 : 400,
          borderBottom:
            pathname === href ? "2px solid #C9A227" : "2px solid transparent",
          paddingBottom: "4px",
        }}
      >
        {label}
      </Typography>
    </Link>
  );

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        borderBottom: "1px solid #E4E1D8",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 5 }}>
        <Typography variant="h5" sx={{ color: "#14213D" }}>
          Ledger
        </Typography>
        <Box sx={{ display: "flex", gap: 3 }}>
          {navLink("/dashboard", "Dashboard")}
          {navLink("/transactions", "Transactions")}
        </Box>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Typography variant="body2" sx={{ color: "#5C6470" }}>
          {userEmail}
        </Typography>
        <Button variant="outlined" size="small" onClick={handleLogout}>
          Logout
        </Button>
      </Box>
    </Box>
  );
}
