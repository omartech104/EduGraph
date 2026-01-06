import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { Student } from '../students/entities/students.entity';
import { Course } from '../courses/entities/courses.entity';
import { Tag } from '../tags/entities/tags.entity';
import { faker } from '@faker-js/faker';

export default class MainSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    const studentFactory = factoryManager.get(Student);
    const tagFactory = factoryManager.get(Tag);
    const courseFactory = factoryManager.get(Course);

    const tags = await tagFactory.saveMany(10);
    const students = await studentFactory.saveMany(20);

    // FIX: Explicitly type the array so it isn't "never[]"
    const courses: Course[] = [];
    
    for (let i = 0; i < 15; i++) {
      const course = await courseFactory.make({
        tags: faker.helpers.arrayElements(tags, { min: 1, max: 3 }),
        students: faker.helpers.arrayElements(students, { min: 2, max: 8 }),
      });
      courses.push(course);
    }

    const courseRepo = dataSource.getRepository(Course);
    const savedCourses = await courseRepo.save(courses);

    for (const course of savedCourses) {
      if (faker.datatype.boolean()) {
        const filtered = savedCourses.filter((c) => c.id !== course.id);
        if (filtered.length > 0) {
           course.prerequisite = faker.helpers.arrayElement(filtered);
        }
      }
    }
    await courseRepo.save(savedCourses);
  }
}