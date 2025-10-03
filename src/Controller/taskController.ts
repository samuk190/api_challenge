
export type TaskStatus = "pending" | "in-progress" |  "completed"
export interface Task {
    id: string;
    title: string;
    status: TaskStatus,
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}

