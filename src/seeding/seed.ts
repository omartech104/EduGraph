import { DataSource, DataSourceOptions } from 'typeorm';
import { runSeeders, SeederOptions } from 'typeorm-extension';
import { Student } from '../students/entities/students.entity';
import { Course } from '../courses/entities/courses.entity';
import { Tag } from '../tags/entities/tags.entity';
import { StudentFactory } from './factories/students.factory';
import { CourseFactory } from './factories/courses.factory';
import { TagFactory } from './factories/tags.factory';
import MainSeeder from './main.seeder';
import { pgConfig } from '../../dbConfig';

const options: DataSourceOptions & SeederOptions = {
    ...pgConfig,
    factories: [StudentFactory, CourseFactory, TagFactory],
    seeds: [MainSeeder],
};

const dataSource = new DataSource(options);

dataSource.initialize().then(async () => {
  console.log("Database initialized for seeding...");
  await dataSource.synchronize(true); 
  await runSeeders(dataSource);
  console.log("Seeding complete!");
  process.exit(0);
}).catch(err => {
  console.error("Error during seeding:", err);
  process.exit(1);
});