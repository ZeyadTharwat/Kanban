import { useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  TextField,
  Toolbar,
  Typography,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import {  Task, TaskStatus } from "../types/types";
import { STATUS_ORDER } from "../utils/helpers";
import { KanbanColumn } from "../components/Kanban/KanbanColumn";
import { TaskDetailsModal } from "../components/Kanban/TaskDetailsModal";
import { AddTaskModal } from "../components/Kanban/AddTaskModal";
import { getTasks } from "../services/tasks";
import { useQuery } from "@tanstack/react-query";


const PAGE_SIZE = 4;


export default function KanbanPage() {
  const [search, setSearch] = useState("");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [pages, setPages] = useState<Record<TaskStatus, number>>({
    backlog: 1,
    in_progress: 1,
    review: 1,
    done: 1,
  });

  const normalizedQuery = search.trim().toLowerCase();

  const { data: TasksResponse, isLoading: isTasksLoading } = useQuery({
    queryFn: getTasks,
    queryKey: ["tasks"],
    staleTime: 0,
    refetchInterval: 0,
  });
  console.log('TasksResponse',TasksResponse?.items)
  const apiItems = TasksResponse?.items || [];
  const tasks: Task[] = useMemo(
    () =>
      apiItems.map((t) => {
        const parsedDueDate = new Date(t.dueDate as unknown as string);
        return {
          ...t,
          dueDate: isNaN(parsedDueDate.getTime()) ? new Date() : parsedDueDate,
        } as Task;
      }),
    [apiItems]
  );
  const filtered = useMemo(() => {
    if (!normalizedQuery) return tasks;
    return tasks.filter((t) => t.title.toLowerCase().includes(normalizedQuery));
  }, [tasks, normalizedQuery]);

  const grouped = useMemo(() => {
    const byStatus: Record<TaskStatus, Task[]> = { backlog: [], in_progress: [], review: [], done: [] };
    for (const t of filtered) byStatus[t.status].push(t);

    for (const status of STATUS_ORDER) {
      byStatus[status] = byStatus[status].slice().sort((a, b) => {
        const diff = a.dueDate.getTime() - b.dueDate.getTime();
        if (diff !== 0) return diff;
        return a.title.localeCompare(b.title);
      });
    }

    return byStatus;
  }, [filtered]);


  const openDetails = (task: Task) => {
    setSelectedTask(task);
    setDetailsOpen(true);
  };

  const closeDetails = () => {
    setDetailsOpen(false);
    setSelectedTask(null);
  };


  const handlePageChange = (status: TaskStatus, next: number) => {
    setPages((prev) => ({ ...prev, [status]: next }));
  };

  const getPageSlice = (status: TaskStatus) => {
    const list = grouped[status];
    const page = pages[status];
    const start = (page - 1) * PAGE_SIZE;
    return list.slice(start, start + PAGE_SIZE);
  };

  const totalCount = filtered.length;
  if (isTasksLoading || !TasksResponse)
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
      );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(1200px 500px at 20% 0%, rgba(79,70,229,0.10), transparent 60%), radial-gradient(900px 450px at 90% 10%, rgba(168,85,247,0.10), transparent 55%), radial-gradient(900px 450px at 70% 100%, rgba(16,185,129,0.08), transparent 55%), linear-gradient(180deg, rgba(241,245,249,1) 0%, rgba(248,250,252,1) 100%)",
      }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        color="transparent"
        sx={{
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid",
          borderColor: "rgba(15,23,42,0.10)",
        }}
      >
        <Toolbar>
          <Container
            maxWidth="xl"
            disableGutters
            sx={{
              px: { xs: 2, md: 3 },
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 900, letterSpacing: 0.2 }}>
                Kanban Board
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {totalCount} task{totalCount === 1 ? "" : "s"}
              </Typography>
            </Box>

            <TextField
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks…"
              sx={{
                width: { xs: 220, sm: 320, md: 360 },
                "& .MuiOutlinedInput-root": {
                  bgcolor: "rgba(255,255,255,0.85)",
                  borderRadius: 2.5,
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setAddOpen(true)}
              sx={{
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 800,
                boxShadow: "0 10px 30px rgba(2,6,23,0.16)",
              }}
            >
              Add task
            </Button>
          </Container>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            overflowX: "auto",
            pb: 1,
          }}
        >
          {STATUS_ORDER.map((status) => {
            const list = grouped[status];
            const count = list.length;

            const maxPage = Math.max(1, Math.ceil(count / PAGE_SIZE));
            const page = Math.min(pages[status], maxPage);
            if (page !== pages[status]) {
              setTimeout(() => handlePageChange(status, page), 0);
            }

            return (
              <KanbanColumn
                key={status}
                status={status}
                count={count}
                tasks={getPageSlice(status)}
                page={page}
                pageSize={PAGE_SIZE}
                onPageChange={(next) => handlePageChange(status, next)}
                onTaskClick={openDetails}
              />
            );
          })}
        </Box>
      </Container>

      <TaskDetailsModal
        open={detailsOpen}
        task={selectedTask}
        onClose={closeDetails}
        onTaskUpdated={(updated) => setSelectedTask(updated)}
      />
      <AddTaskModal open={addOpen} onClose={() => setAddOpen(false)} />
    </Box>
  );
}