import { Chip, Paper, Stack, Typography } from "@mui/material";
import { TaskCardProps } from "../../types/types";
import { severityChipSx } from "../../utils/helpers";
import { formatDate } from "../../utils/FormatDate";

export function TaskCard({ task, onClick }: TaskCardProps) {
    const sev = severityChipSx(task.severity);
  
    return (
      <Paper
        elevation={0}
        onClick={() => onClick(task)}
        sx={{
          p: 1.35,
          borderRadius: 1,
          cursor: "pointer",
          border: "1px solid",
          borderColor: "rgba(15,23,42,0.08)",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.92) 100%)",
          transition: "transform 140ms ease, box-shadow 140ms ease, border-color 140ms ease",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 10px 30px rgba(2,6,23,0.10)",
            borderColor: "rgba(15,23,42,0.14)",
          },
        }}
      >
        <Stack spacing={0.8}>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1}>
            <Typography variant="subtitle2" sx={{ lineHeight: 1.25 }}>
              {task.title}
            </Typography>
  
            <Chip
              size="small"
              variant="outlined"
              label={sev.label}
              sx={{
                height: 22,
                ...sev.sx,
              }}
            />
          </Stack>
  
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {task.description}
          </Typography>
  
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="caption" color="text.secondary">
              Due {formatDate(task.dueDate)}
            </Typography>
            {task.notes ? (
              <Chip
                size="small"
                label="Notes"
                variant="outlined"
                sx={{
                  height: 20,
                  fontSize: 11,
                  borderColor: "rgba(15,23,42,0.14)",
                  bgcolor: "rgba(2,6,23,0.02)",
                }}
              />
            ) : null}
          </Stack>
        </Stack>
      </Paper>
    );
  }
  