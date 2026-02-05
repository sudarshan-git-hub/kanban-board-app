export interface Task {
  id: string;
  title: string;
}

export interface Column {
  title: string;
  items: Task[];
}

export type ColumnsState = Record<string, Column>;
