import { ChangeEvent } from "react";
import { Box, Divider, Pagination as MuiPagination, SxProps, Theme } from "@mui/material";

interface PaginationProps {
  count: number;
  page: number;
  onChange: (event: ChangeEvent<unknown>, value: number) => void;
  color?: "primary" | "secondary" | "standard";
  size?: "small" | "medium" | "large";
  siblingCount?: number;
  boundaryCount?: number;
  showDivider?: boolean;
  scrollToTop?: boolean;
  sx?: SxProps<Theme>;
  containerSx?: SxProps<Theme>;
}

const Pagination = ({
  count,
  page,
  onChange,
  color = "primary",
  size = "medium",
  siblingCount = 0,
  boundaryCount = 1,
  showDivider = true,
  scrollToTop = false,
  sx,
  containerSx,
}: PaginationProps) => {
  if (count <= 1) {
    return null;
  }

  const handleChange = (event: ChangeEvent<unknown>, value: number) => {
    onChange(event, value);
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {showDivider && <Divider />}
      <Box
        sx={{
          px: { xs: 2, md: 3 },
          py: 1.5,
          display: "flex",
          justifyContent: "center",
          bgcolor: "rgba(246,247,251,0.6)",
          ...containerSx,
        }}
      >
        <MuiPagination
          count={count}
          page={page}
          onChange={handleChange}
          color={color}
          size={size}
          siblingCount={siblingCount}
          boundaryCount={boundaryCount}
          sx={sx}
        />
      </Box>
    </>
  );
};

export default Pagination;
