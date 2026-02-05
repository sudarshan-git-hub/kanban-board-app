import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";
import { type Column as ColumnType } from "../features/kanban/types";

interface Props {
  column: ColumnType;
}

export default function Column({ column }: Props) {
  return (
    <div className="bg-gray-100 p-4 rounded-xl w-80 h-[380px] shadow">
      <h2 className="text-lg font-bold mb-3">{column.title}</h2>

      <SortableContext
        items={column.items.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        {column.items.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </SortableContext>
    </div>
  );
}
