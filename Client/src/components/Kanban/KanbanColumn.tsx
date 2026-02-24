import { KanbanColumnProps, TaskStatus } from "../../types/types";
import { Box, Paper, Stack, Typography, Chip, Divider, Pagination } from "@mui/material";
import { STATUS_LABEL } from "../../utils/helpers";
import { TaskCard } from "./TaskCard";

const STATUS_STYLE: Record<
    TaskStatus,
    {
        dot: string;
        headerBg: string;
        headerBorder: string;
        surfaceBg: string;
    }
> = {
    backlog: {
        dot: "#4F46E5",
        headerBg: "linear-gradient(180deg, rgba(79,70,229,0.14), rgba(79,70,229,0.04))",
        headerBorder: "rgba(79,70,229,0.22)",
        surfaceBg: "rgba(79,70,229,0.03)",
    },
    in_progress: {
        dot: "#F59E0B",
        headerBg: "linear-gradient(180deg, rgba(245,158,11,0.16), rgba(245,158,11,0.05))",
        headerBorder: "rgba(245,158,11,0.26)",
        surfaceBg: "rgba(245,158,11,0.035)",
    },
    review: {
        dot: "#A855F7",
        headerBg: "linear-gradient(180deg, rgba(168,85,247,0.15), rgba(168,85,247,0.05))",
        headerBorder: "rgba(168,85,247,0.25)",
        surfaceBg: "rgba(168,85,247,0.03)",
    },
    done: {
        dot: "#10B981",
        headerBg: "linear-gradient(180deg, rgba(16,185,129,0.16), rgba(16,185,129,0.05))",
        headerBorder: "rgba(16,185,129,0.26)",
        surfaceBg: "rgba(16,185,129,0.03)",
    },
};

export function KanbanColumn({ status, count, tasks, page, pageSize, onPageChange, onTaskClick }: KanbanColumnProps) {
    const pageCount = Math.max(1, Math.ceil(count / pageSize));
    const style = STATUS_STYLE[status];

    return (
        <Paper
            elevation={0}
            sx={{
                width: 330,
                flex: "0 0 auto",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "rgba(15,23,42,0.10)",
                background: `linear-gradient(180deg, ${style.surfaceBg} 0%, rgba(255,255,255,0.70) 55%, rgba(255,255,255,0.90) 100%)`,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                minHeight: 560,
            }}
        >
            <Box
                sx={{
                    px: 1.5,
                    py: 1.25,
                    borderBottom: "1px solid",
                    borderColor: style.headerBorder,
                    background: style.headerBg,
                }}
            >
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Box
                            sx={{
                                width: 10,
                                height: 10,
                                borderRadius: 999,
                                bgcolor: style.dot,
                                boxShadow: `0 0 0 4px rgba(0,0,0,0.03)`,
                            }}
                        />
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, letterSpacing: 0.2 }}>
                            {STATUS_LABEL[status]}
                        </Typography>
                        <Chip
                            size="small"
                            label={count}
                            sx={{
                                height: 22,
                                fontWeight: 700,
                                bgcolor: "rgba(2,6,23,0.04)",
                                border: "1px solid rgba(2,6,23,0.08)",
                            }}
                        />
                    </Stack>
                </Stack>
            </Box>

            <Stack spacing={1} sx={{ flex: 1, overflow: "auto", p: 1.5, pr: 1.25 }}>
                {tasks.length === 0 ? (
                    <Box
                        sx={{
                            border: "1px dashed rgba(15,23,42,0.18)",
                            borderRadius: 2.5,
                            p: 2,
                            color: "text.secondary",
                            textAlign: "center",
                            mt: 0.5,
                            bgcolor: "rgba(255,255,255,0.65)",
                        }}
                    >
                        <Typography variant="body2">No tasks</Typography>
                    </Box>
                ) : (
                    tasks.map((t) => <TaskCard key={t.id} task={t} onClick={onTaskClick} />)
                )}
            </Stack>

            <Divider />

            <Box sx={{ px: 1.5, py: 1.1 }}>
                <Stack direction="row" justifyContent="center">
                    <Pagination
                        size="small"
                        count={pageCount}
                        page={page}
                        onChange={(_, next) => onPageChange(next)}
                        siblingCount={0}
                        boundaryCount={1}
                    />
                </Stack>
            </Box>
        </Paper>
    );
}
