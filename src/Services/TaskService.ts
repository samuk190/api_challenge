import { randomUUID } from "crypto";
import { Task, TaskStatus } from "../controller/taskController";


let tasks : Task[] =[];

export const findAll(): Task[] => {
    return tasks;
}

export const find = (id:string)  => {
    return tasks.find(task => task.id === id);

}

export const create ( title,description): Task | undefined {
    if(!title) {
        throw new Error('Title is undefined');
    }
const newTask : Task = {
    id: randomUUID(),
    title: description,
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date(),
}
tasks.push(newTask);
return newTask;
}
export const updateStatus = (id: string,status: TaskStatus) : Task | undefined {

    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex === -1){
        return undefined;
    }
}


