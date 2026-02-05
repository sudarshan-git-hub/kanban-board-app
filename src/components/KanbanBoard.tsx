import { useDispatch, useSelector } from "react-redux";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { RootState, AppDispatch } from "../app/store";
import Column from "./Column";
import { addTask, moveTask } from "../features/kanban/kanbanSlice";
import { useState } from "react";
import { type DragEndEvent } from "@dnd-kit/core";

export default function KanbanBoard() {
  const dispatch = useDispatch<AppDispatch>();
  const columns = useSelector((state: RootState) => state.kanban.columns);
  const [task, setTask] = useState<string>("");

  const sensors = useSensors(useSensor(PointerSensor));

  const findColumnByTaskId = (id: string) =>
    Object.keys(columns).find((key) =>
      columns[key].items.some((item) => item.id === id),
    );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    const sourceCol = findColumnByTaskId(String(active.id));
    const destCol = findColumnByTaskId(String(over.id));
    if (!sourceCol || !destCol) return;

    dispatch(
      moveTask({
        sourceCol,
        destCol,
        activeId: String(active.id),
        overId: String(over.id),
      }),
    );
  };
  const handleAddTask = () => {
    if (!task.trim()) return;
    dispatch(addTask(task));
    setTask("");
  };
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-3xl font-bold mb-6">
        Kanban Board App
      </h1>

      <div className="mb-6 flex gap-2">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="New task"
          className="border p-2 rounded-xl w-64 text-sm"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-600 text-white px-4 rounded-xl text-sm"
        >
          Add
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-6">
          {Object.values(columns).map((column, index) => (
            <Column key={index} column={column} />
          ))}
        </div>
      </DndContext>
    </div>
  );
}
