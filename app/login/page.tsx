"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async () => {
    setError("");
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) setError(error.message);
      else {
        setError("Account created. You can log in now.");
        setIsSignUp(false);
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setError(error.message);
      else router.push("/dashboard");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FAF9F6",
      }}
    >
      <Box
        sx={{
          width: 380,
          padding: 5,
          backgroundColor: "#FFFFFF",
          border: "1px solid #E4E1D8",
          borderTop: "3px solid #C9A227",
        }}
      >
        <Typography variant="h4" sx={{ marginBottom: 1 }}>
          Ledger
        </Typography>
        <Typography variant="body2" sx={{ color: "#5C6470", marginBottom: 4 }}>
          {isSignUp ? "Create your account" : "Sign in to your account"}
        </Typography>

        {error && (
          <Alert severity="info" sx={{ marginBottom: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          label="Email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ marginBottom: 2 }}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ marginBottom: 3 }}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          sx={{ marginBottom: 2, padding: "10px" }}
        >
          {isSignUp ? "Sign Up" : "Login"}
        </Button>
        <Button variant="text" fullWidth onClick={() => setIsSignUp(!isSignUp)}>
          {isSignUp
            ? "Already have an account? Login"
            : "Don't have an account? Sign Up"}
        </Button>
      </Box>
    </Box>
  );
}
