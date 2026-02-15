export interface Task {
    id: string;
    title: string;
    description: string;
    acceptanceCriteria: AcceptanceCriteria[]
    priority: number;
    status: TaskStatus;
    createDate: Date;
    dateCompleted?: Date;
    dueDate: Date;
};

export type AcceptanceCriteria = {
    criteria: string;
    status: boolean;
};

export type TaskStatus = 'todo' | 'in-progress' | 'done';