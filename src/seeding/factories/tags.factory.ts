import { setSeederFactory } from 'typeorm-extension';
import { Tag } from '../../tags/entities/tags.entity';

export const TagFactory = setSeederFactory(Tag, (faker) => {
  const tag = new Tag();
  // Generate random tech words like "Backend", "TypeScript", etc.
  tag.name = faker.hacker.ingverb() + ' ' + faker.hacker.noun();
  return tag;
});