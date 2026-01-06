import { setSeederFactory } from 'typeorm-extension';
import { Course } from '../../courses/entities/courses.entity';

export const CourseFactory = setSeederFactory(Course, (faker) => {
  const course = new Course();
  course.title= faker.company.catchPhrase();
  course.Description = faker.lorem.paragraph();
  return course
});
