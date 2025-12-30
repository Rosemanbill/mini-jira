import { TaskService } from "./tasks.service";
import { Controller,Get,Post,Body,Param,Delete,Patch } from "@nestjs/common";
import { CreateTaskDto } from "./dto/create-task.dto";

@Controller('tasks')
export class TaskController {
    constructor(private readonly taskService: TaskService) {}

    @Post()
    create(@Body() dto: CreateTaskDto){
        return this.taskService.create(dto.title);
    }

    @Get()
    findAll(){
        return this.taskService.findAll();
    }
    
    @Patch(':id')
    complete(@Param('id') id: string){
        return this.taskService.complete(id);
    }

    @Delete(':id')
    remove(@Param('id') id:string){
        console.log('DELETE HIT:', id);
        return this.taskService.delete(id)
    }
}