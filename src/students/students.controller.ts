import { Controller, Get } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {
  constructor(private readonly students: StudentsService) {}

  @Get('/student')
  getallStudent() {
    return this.students.fetchAllStudent();
  }
  @Get('/getStudent')
  createStudent() {
    return this.students.createStudent();
  }
}
