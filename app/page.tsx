import { Button, Typography, Box } from "@mui/material";
import Link from "next/link";

export default function Home() {
  return (
    <Box sx={{ padding: 5 }}>
      <Typography variant="h3" color="primary">
        My Finance Tool
      </Typography>
      <Typography variant="body1" sx={{ marginTop: 2, marginBottom: 3 }}>
        This is where the dashboard will go.
      </Typography>
      <Link href="/login" style={{ textDecoration: "none" }}>
        <Button variant="contained" color="primary">
          Login page{" "}
        </Button>
      </Link>
    </Box>
  );
}
