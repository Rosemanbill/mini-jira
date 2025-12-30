import { Injectable, NotFoundException } from "@nestjs/common";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Task } from "./task.schema";

@Injectable()
export class TaskService{
    constructor(
        @InjectModel(Task.name)
        private taskModel: Model<Task>,
    ){}

    create(title: string){
        return this.taskModel.create({title})
    }

    findAll(){
        return this.taskModel.find();
    }

    async complete(id: string){
        const task = await this.taskModel.findByIdAndUpdate(
            id,
            {completed: true},
            {new: true},
        );
        if(!task) {
            throw new NotFoundException('Task not found');
        }
        return task
    }

    async delete(id: string){
        const task = this.taskModel.findByIdAndDelete(id);
        if(!task){
            throw new NotFoundException('Task not found');
        }
        return task;
    }
}