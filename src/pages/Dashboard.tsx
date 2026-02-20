import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useTasks, Task, TaskStatus } from "@/hooks/useTasks";
import TaskCard from "@/components/TaskCard";
import TaskModal from "@/components/TaskModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckSquare,
  Plus,
  Search,
  LogOut,
  ListTodo,
  Loader,
  CheckCircle2,
  LayoutGrid,
  ClipboardList,
} from "lucide-react";

type FilterStatus = "all" | TaskStatus;

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { tasks, addTask, updateTask, deleteTask } = useTasks(user?.id);
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSave = (data: Omit<Task, "id" | "userId" | "createdAt">) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
    } else {
      addTask(data);
    }
    setModalOpen(false);
    setEditingTask(null);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleStatusChange = (id: string, status: TaskStatus) => {
    updateTask(id, { status });
  };

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const matchesFilter = filter === "all" || t.status === filter;
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  const counts = useMemo(() => ({
    all: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  }), [tasks]);

  const filters: { key: FilterStatus; label: string; icon: React.ElementType; count: number }[] = [
    { key: "all", label: "All Tasks", icon: LayoutGrid, count: counts.all },
    { key: "todo", label: "To Do", icon: ListTodo, count: counts.todo },
    { key: "in_progress", label: "In Progress", icon: Loader, count: counts.in_progress },
    { key: "done", label: "Done", icon: CheckCircle2, count: counts.done },
  ];

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="glass border-b border-border sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
              <CheckSquare className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold gradient-text">TaskFlow</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span className="text-foreground font-medium">{user?.name}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-foreground hover:bg-secondary gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="font-display text-3xl font-bold text-foreground">
            Good day, <span className="gradient-text">{user?.name?.split(" ")[0]}</span> 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            {counts.done}/{counts.all} tasks completed
            {counts.in_progress > 0 && ` · ${counts.in_progress} in progress`}
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "To Do", value: counts.todo, color: "text-muted-foreground", bg: "bg-muted/30" },
            { label: "In Progress", value: counts.in_progress, color: "text-primary", bg: "bg-primary/10" },
            { label: "Done", value: counts.done, color: "text-emerald-400", bg: "bg-emerald-400/10" },
          ].map((stat) => (
            <div key={stat.label} className={`glass rounded-xl p-4 text-center ${stat.bg} animate-fade-in`}>
              <div className={`font-display text-3xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-muted-foreground text-sm mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-secondary border-border focus:border-primary text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <Button
            onClick={() => { setEditingTask(null); setModalOpen(true); }}
            className="gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 transition-opacity gap-2 shrink-0"
          >
            <Plus className="w-4 h-4" />
            New Task
          </Button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {filters.map(({ key, label, icon: Icon, count }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                filter === key
                  ? "gradient-primary text-primary-foreground shadow-glow"
                  : "glass text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
              <span className={`text-xs px-1.5 py-0.5 rounded-md ${filter === key ? "bg-primary-foreground/20" : "bg-muted"}`}>
                {count}
              </span>
            </button>
          ))}
        </div>

        {/* Task list */}
        {filtered.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center animate-fade-in">
            <ClipboardList className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              {tasks.length === 0 ? "No tasks yet" : "No tasks found"}
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              {tasks.length === 0
                ? "Create your first task to get started"
                : "Try adjusting your search or filter"}
            </p>
            {tasks.length === 0 && (
              <Button
                onClick={() => { setEditingTask(null); setModalOpen(true); }}
                className="gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 gap-2"
              >
                <Plus className="w-4 h-4" />
                Create First Task
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEdit}
                onDelete={deleteTask}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditingTask(null); }}
        />
      )}
    </div>
  );
};

export default Dashboard;
