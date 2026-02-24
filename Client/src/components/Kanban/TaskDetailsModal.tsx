import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { TaskDetailsDialogProps, Severity, TaskFormValues } from "../../types/types";
import { severityChipSx, STATUS_LABEL, STATUS_ORDER, SEVERITY_LABEL } from "../../utils/helpers";
import { formatDate, toISODateInput } from "../../utils/FormatDate";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { updateTask, deleteTask } from "../../services/tasks";
import { queryClient } from "../../main";


export function TaskDetailsModal({ open, task, onClose, onTaskUpdated }: TaskDetailsDialogProps) {

    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState<TaskFormValues | null>(null);

    const deleteMutation = useMutation({
        mutationFn: () => deleteTask(task!.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
            onClose();
        },
    });

    const updateMutation = useMutation({
        mutationFn: async () => {
            if (!task || !form) return;

            const payload = {
                title: form.title.trim(),
                description: form.description.trim(),
                status: form.status,
                dueDate: new Date(form.dueDate + "T00:00:00"),
                severity: form.severity,
                notes: form.notes.trim() ? form.notes : undefined,
            };

            await updateTask(task.id, payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
            setIsEditing(false);

            if (task && form && onTaskUpdated) {
                onTaskUpdated({
                    ...task,
                    title: form.title.trim(),
                    description: form.description.trim(),
                    status: form.status,
                    dueDate: new Date(form.dueDate + "T00:00:00"),
                    severity: form.severity,
                    notes: form.notes.trim() ? form.notes : undefined,
                });
            }
        },
    });

    if (!task) return null;

    const sev = severityChipSx(task.severity);

    const handleChange =
        <K extends keyof TaskFormValues>(key: K) =>
            (e: React.ChangeEvent<HTMLInputElement>) => {
                if (!form) return;
                setForm({ ...form, [key]: e.target.value } as TaskFormValues);
            };

    const handleDelete = () => {
        deleteMutation.mutate();
    };

    const handleSave = () => {
        updateMutation.mutate();
    };

    const handleStartEdit = () => {
        if (!task) return;

        setForm({
            title: task.title,
            description: task.description,
            status: task.status,
            dueDate: toISODateInput(task.dueDate),
            severity: task.severity,
            notes: task.notes ?? "",
        });
        setIsEditing(true);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle sx={{ pr: 6 }}>
                <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={2}>
                    <Box>
                        <Typography variant="h6" sx={{ lineHeight: 1.2, fontWeight: 800 }}>
                            {task.title}
                        </Typography>

                        <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center" flexWrap="wrap" useFlexGap>
                            <Chip size="small" label={STATUS_LABEL[task.status]} sx={{ bgcolor: "rgba(2,6,23,0.04)" }} />
                            <Chip size="small" variant="outlined" label={sev.label} sx={{ ...sev.sx }} />
                            <Chip size="small" variant="outlined" label={`Due ${formatDate(task.dueDate)}`} />
                        </Stack>
                    </Box>

                    <IconButton onClick={onClose} sx={{ mt: -0.5 }}>
                        <CloseIcon />
                    </IconButton>
                </Stack>
            </DialogTitle>

            <DialogContent dividers>
                {isEditing && form ? (
                    <Stack spacing={2}>
                        <TextField
                            label="Title"
                            fullWidth
                            value={form.title}
                            onChange={handleChange("title")}
                        />

                        <TextField
                            label="Description"
                            fullWidth
                            multiline
                            minRows={3}
                            value={form.description}
                            onChange={handleChange("description")}
                        />

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                            <TextField
                                select
                                label="Status"
                                fullWidth
                                value={form.status}
                                onChange={handleChange("status")}
                            >
                                {STATUS_ORDER.map((s) => (
                                    <MenuItem key={s} value={s}>
                                        {STATUS_LABEL[s]}
                                    </MenuItem>
                                ))}
                            </TextField>

                            <TextField
                                select
                                label="Severity"
                                fullWidth
                                value={form.severity}
                                onChange={handleChange("severity")}
                            >
                                {(["low", "medium", "high"] as Severity[]).map((sevKey) => (
                                    <MenuItem key={sevKey} value={sevKey}>
                                        {SEVERITY_LABEL[sevKey]}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Stack>

                        <TextField
                            label="Due date"
                            type="date"
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                            value={form.dueDate}
                            onChange={handleChange("dueDate")}
                        />

                        <TextField
                            label="Notes"
                            fullWidth
                            multiline
                            minRows={3}
                            value={form.notes}
                            onChange={handleChange("notes")}
                        />
                    </Stack>
                ) : (
                    <Stack spacing={2}>
                        <Box>
                            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 800 }}>
                                Description
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "pre-wrap" }}>
                                {task.description}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 800 }}>
                                Notes
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "pre-wrap" }}>
                                {task.notes?.trim() ? task.notes : "—"}
                            </Typography>
                        </Box>
                    </Stack>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Close</Button>
                <Button
                    color="error"
                    onClick={handleDelete}
                    disabled={deleteMutation.isPending}
                >
                    Delete task
                </Button>
                {isEditing ? (
                    <>
                        <Button
                            variant="outlined"
                            onClick={() => setIsEditing(false)}
                            disabled={updateMutation.isPending}
                        >
                            Cancel edit
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleSave}
                            disabled={updateMutation.isPending}
                        >
                            Save changes
                        </Button>
                    </>
                ) : (
                    <Button variant="contained" onClick={handleStartEdit}>
                        Update task
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}
