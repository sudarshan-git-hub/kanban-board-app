import { type ColumnsState } from "../features/kanban/types";

export const initialData: ColumnsState = {
  todo: {
    title: "To Do",
    items: [
      { id: "1", title: "Design UI" },
      { id: "2", title: "Setup Project" },
    ],
  },
  inProgress: {
    title: "In Progress",
    items: [{ id: "3", title: "Implement Drag & Drop" }],
  },
  done: {
    title: "Done",
    items: [{ id: "4", title: "Planning" }],
  },
};
