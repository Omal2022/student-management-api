import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentsService {
  fetchAllStudent(): string {
    return 'Fetch done successfully';
  }
  createStudent(): string {
    return 'Student created successfully';
  }
}
