import { IsNotEmpty,IsString,Min,MinLength } from "class-validator";

export class CreateTaskDto{
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    title: string;
}