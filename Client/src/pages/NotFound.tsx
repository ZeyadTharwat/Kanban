import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import SentimentDissatisfiedRoundedIcon from "@mui/icons-material/SentimentDissatisfiedRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

function NotFound() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        px: 2,
        background: (t) =>
          `radial-gradient(900px circle at 15% 15%, ${t.palette.primary.main}22, transparent 55%),
           radial-gradient(900px circle at 85% 20%, ${t.palette.secondary.main}22, transparent 55%),
           linear-gradient(180deg, ${t.palette.background.default}, ${t.palette.background.default})`,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3.5 },
            borderRadius: 4,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(10px)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: -120,
              background:
                "conic-gradient(from 180deg, rgba(37,99,235,0.18), rgba(124,58,237,0.18), rgba(34,197,94,0.12), rgba(37,99,235,0.18))",
              filter: "blur(26px)",
              opacity: 0.65,
              pointerEvents: "none",
            }}
          />

          <Box sx={{ position: "relative" }}>
            <Stack spacing={2} alignItems="center" textAlign="center">
              <Box
                sx={{
                  width: 62,
                  height: 62,
                  borderRadius: 3,
                  display: "grid",
                  placeItems: "center",
                  bgcolor: "rgba(37,99,235,0.10)",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <SentimentDissatisfiedRoundedIcon fontSize="large" />
              </Box>

              <Typography
                sx={{
                  fontWeight: 900,
                  letterSpacing: -0.6,
                  fontSize: { xs: 42, sm: 52 },
                  lineHeight: 1,
                }}
              >
                404
              </Typography>

              <Box>
                <Typography variant="h6" sx={{ fontWeight: 900 }}>
                  Page not found
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
                  The page you’re looking for doesn’t exist or may have been moved.
                </Typography>
              </Box>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.2}
                sx={{ pt: 1, width: "100%" }}
              >
                <Button
                  component={RouterLink}
                  to="/"
                  variant="contained"
                  startIcon={<HomeRoundedIcon />}
                  sx={{ flex: 1, py: 1.1, borderRadius: 2, fontWeight: 800 }}
                >
                  Go Home
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<ArrowBackRoundedIcon />}
                  onClick={() => navigate(-1)}
                  sx={{ flex: 1, py: 1.1, borderRadius: 2, fontWeight: 800 }}
                >
                  Go Back
                </Button>
              </Stack>

              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                If you think this is a mistake, try refreshing or contact support.
              </Typography>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default NotFound;
