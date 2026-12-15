import { Box, CardContent, styled, Typography } from "@mui/material";

export const CardHeaderContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "1rem",
  padding: "12px 1rem 0",
});

export const StyledCardContent = styled(CardContent)({
  minHeight: 36,
});

export const StyledTitle = styled("div", {
  shouldForwardProp: (prop) => prop !== "error",
})<{ error?: boolean }>(({ theme, error }) => ({
  color: error ? theme.palette.secondary.main : theme.palette.grey[700],
  fontWeight: "bold !important",
  fontSize: "var(--widget-title-font-size, 1.1rem) !important",
  display: "flex",
  gap: "1rem",
  alignItems: "center",
  height: "100%",
}));

export const StyledDescription = styled(Typography)(({ theme }) => ({
  fontStyle: "italic",
  fontSize: "0.85rem",
  color: theme.palette.grey[700],
}));

export const StyledChip = styled(Box)(({ theme }) => ({
  padding: "0 8px",
  borderRadius: 10,
  border: `1px solid ${theme.palette.grey[500]}`,
}));

export const NoData = styled("div")({
  display: "flex",
  fontStyle: "italic",
  justifyContent: "center",
});
