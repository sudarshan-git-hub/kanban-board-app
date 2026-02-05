import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialData } from "../../data/initialData";
import { type ColumnsState } from "./types";
import { arrayMove } from "@dnd-kit/sortable";

interface MoveTaskPayload {
  sourceCol: string;
  destCol: string;
  activeId: string;
  overId: string;
}

interface KanbanState {
  columns: ColumnsState;
}

const initialState: KanbanState = {
  columns: initialData,
};

const kanbanSlice = createSlice({
  name: "kanban",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => {
      state.columns.todo.items.push({
        id: Date.now().toString(),
        title: action.payload,
      });
    },
    moveTask: (state, action: PayloadAction<MoveTaskPayload>) => {
      const { sourceCol, destCol, activeId, overId } = action.payload;

      if (sourceCol === destCol) {
        const items = state.columns[sourceCol].items;
        const oldIndex = items.findIndex((i) => i.id === activeId);
        const newIndex = items.findIndex((i) => i.id === overId);
        state.columns[sourceCol].items = arrayMove(items, oldIndex, newIndex);
      } else {
        const sourceItems = state.columns[sourceCol].items;
        const destItems = state.columns[destCol].items;
        const index = sourceItems.findIndex((i) => i.id === activeId);
        const [moved] = sourceItems.splice(index, 1);
        destItems.push(moved);
      }
    },
  },
});

export const { addTask, moveTask } = kanbanSlice.actions;
export default kanbanSlice.reducer;
