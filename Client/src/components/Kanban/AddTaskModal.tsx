import { useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toISODateInput } from "../../utils/FormatDate";
import { AddTaskDialogProps, Severity, TaskFormValues, TaskPayload } from "../../types/types";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, Stack, TextField } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { SEVERITY_LABEL, STATUS_LABEL, STATUS_ORDER } from "../../utils/helpers";
import { useMutation } from "@tanstack/react-query";
import { createTask } from "../../services/tasks";
import { queryClient } from "../../main";

const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  status: z.enum(["backlog", "in_progress", "review", "done"]),
  dueDate: z.string().min(1, "Due date is required"),
  severity: z.enum(["low", "medium", "high"]),
  notes: z.string(),
});

export function AddTaskModal({ open, onClose }: AddTaskDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "backlog",
      dueDate: toISODateInput(new Date()),
      severity: "medium",
      notes: "",
    },
  });

  useEffect(() => {
    if (!open) return;
    reset({
      title: "",
      description: "",
      status: "backlog",
      dueDate: toISODateInput(new Date()),
      severity: "medium",
      notes: "",
    });
  }, [open, reset]);

  const { mutate, isPending } = useMutation({
    mutationFn: (values: TaskFormValues) => {
      const payload = {
        title: values.title.trim(),
        description: values.description.trim(),
        status: values.status,
        dueDate: new Date(values.dueDate + "T00:00:00"),
        severity: values.severity,
        notes: values.notes.trim() ? values.notes : undefined,
      };

      return createTask(payload as TaskPayload);
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["tasks"] });
        onClose();
    },
  });

    const onSubmit = (values: TaskFormValues) => {
    mutate(values);
  };
  
    return (
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ pr: 6, fontWeight: 800 }}>
          New task
          <IconButton onClick={onClose} sx={{ position: "absolute", right: 12, top: 10 }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
  
        <DialogContent dividers>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Stack spacing={2}>
              <TextField
                label="Title"
                fullWidth
                autoFocus
                {...register("title")}
                error={!!errors.title}
                helperText={errors.title?.message}
              />

              <TextField
                label="Description"
                fullWidth
                multiline
                minRows={3}
                {...register("description")}
                error={!!errors.description}
                helperText={errors.description?.message}
              />

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  select
                  label="Status"
                  fullWidth
                  defaultValue="backlog"
                  {...register("status")}
                  error={!!errors.status}
                  helperText={errors.status?.message}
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
                  defaultValue="medium"
                  {...register("severity")}
                  error={!!errors.severity}
                  helperText={errors.severity?.message}
                >
                  {(["low", "medium", "high"] as Severity[]).map((sev) => (
                    <MenuItem key={sev} value={sev}>
                      {SEVERITY_LABEL[sev]}
                    </MenuItem>
                  ))}
                </TextField>
              </Stack>

              <TextField
                label="Due date"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                {...register("dueDate")}
                error={!!errors.dueDate}
                helperText={errors.dueDate?.message}
              />

              <TextField
                label="Notes (optional)"
                fullWidth
                multiline
                minRows={3}
                {...register("notes")}
                error={!!errors.notes}
                helperText={errors.notes?.message}
              />
            </Stack>

            <DialogActions sx={{ mt: 2, px: 0 }}>
              <Button onClick={onClose}>Cancel</Button>
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting || isPending}
              >
                Create
              </Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    );
  }
