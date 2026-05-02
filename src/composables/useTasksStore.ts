import { computed } from 'vue';
import { ref, type Ref } from 'vue';

const STORAGE_KEY = 'tasks';
type Task = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};
const tasks: Ref<Task[]> = ref([]);
// Load from localStorage on initialization
const loadTasks = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      tasks.value = JSON.parse(stored) as Task[];
    } catch {
      tasks.value = [];
    }
  }
};

// Save to localStorage
const saveTasks = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks.value));
};

export function useTasksStore() {
  const totalTasks = computed<number>(() => tasks.value.length);

  const completedTasks = computed<number>(() => tasks.value.filter((t) => t.completed).length);

  const completionRate = computed<number>(() => {
    if (totalTasks.value === 0) return 0;
    return Math.round((completedTasks.value / totalTasks.value) * 100);
  });

  const addTask = (title: string) => {
    const task = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    tasks.value.push(task);
    saveTasks();
  };

  const toggleTask = (id: number) => {
    const task = tasks.value.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
    }
  };

  const deleteTask = (id: number) => {
    tasks.value = tasks.value.filter((t) => t.id !== id);
    saveTasks();
  };

  const getAllTasks = () => tasks.value;

  const getActiveTasks = () => tasks.value.filter((t) => !t.completed);

  const getCompletedTasks = () => tasks.value.filter((t) => t.completed);

  return {
    tasks,
    totalTasks,
    completedTasks,
    completionRate,
    addTask,
    toggleTask,
    deleteTask,
    getAllTasks,
    getActiveTasks,
    getCompletedTasks,
    loadTasks,
  };
}
