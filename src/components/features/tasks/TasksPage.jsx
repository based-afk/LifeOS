import { useState } from "react";
import TaskItem from "./TaskItem";
const initialTasks = [
  {
    id: 1,
    title: "Finish LifeOS sidebar layout",
    completed: false,
  },
  {
    id: 2,
    title: "Implement task add functionality",
    completed: true,
  },
  {
    id: 3,
    title: "Design finance page UI",
    completed: false,
  },
  {
    id: 4,
    title: "Refactor useTasks hook",
    completed: false,
  },
  {
    id: 5,
    title: "Test dark mode toggle",
    completed: true,
  },
];

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);
  function onToggle(id) {
    let updatedTasks = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  }
  function onUpdate(id, newTitle) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          return { ...task, title: newTitle };
        }
        return task;
      }),
    );
  }
  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold text-center ">My Tasks!</h1>
      <div className="max-w-4xl mx-auto px-8 py-6 space-y-6 ">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} />
        ))}
      </div>
    </div>
  );
}
