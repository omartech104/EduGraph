import { setSeederFactory } from 'typeorm-extension';
import { Student } from '../../students/entities/students.entity';

export const StudentFactory = setSeederFactory(Student, (faker) => {
  const student = new Student();
  student.firstName = faker.person.firstName();
  student.lastName = faker.person.lastName();
  return student;
});