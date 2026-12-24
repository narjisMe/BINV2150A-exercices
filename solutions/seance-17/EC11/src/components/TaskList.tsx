import { useEffect, useState } from "react";

export type Task = {
  id: number;
  text: string;
  done: boolean;
};

const isTask = (value: unknown): value is Task =>
  typeof value === "object" &&
  value !== null &&
  "id" in value &&
  typeof value.id === "number" &&
  "text" in value &&
  typeof value.text === "string" &&
  "done" in value &&
  typeof value.done === "boolean";

const readTasks = (): Task[] => {
  try {
    const saved = localStorage.getItem("tasks");
    if (saved === null) return [];
    const parsed: unknown = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.every(isTask)) return parsed;
    return [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

const TaskList = () => {
  const [tasks, setTasks] = useState<Task[]>(readTasks);
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = () => {
    if (input === "") return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };

  const deleteTask = (id: number) => {
    setTasks([...tasks.filter((task) => task.id !== id)]);
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, done: !task.done };
        }
        return task;
      })
    );
  };

  return (
    <>
      <input value={input} onChange={(e) => setInput(e.target.value)}></input>
      <button onClick={handleAdd}>Ajouter</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {" "}
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            {task.text}{" "}
            <button onClick={() => deleteTask(task.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default TaskList;
