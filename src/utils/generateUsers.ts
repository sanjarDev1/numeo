import { faker } from "@faker-js/faker";
import type { User } from "../types/user";

const DEPARTMENTS = [
  "Engineering",
  "Marketing",
  "Sales",
  "HR",
  "Finance",
  "Operations",
  "Design",
  "Product",
  "Legal",
  "Support",
];

export function generateUsers(count: number): User[] {
  faker.seed(42);
  const users: User[] = [];

  for (let i = 0; i < count; i++) {
    users.push({
      id: faker.string.uuid(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email().toLowerCase(),
      age: faker.number.int({ min: 18, max: 65 }),
      country: faker.location.country(),
      department:
        DEPARTMENTS[faker.number.int({ min: 0, max: DEPARTMENTS.length - 1 })],
      salary: faker.number.int({ min: 30_000, max: 200_000 }),
      joinDate: faker.date
        .between({ from: "2015-01-01", to: "2025-12-31" })
        .toISOString()
        .split("T")[0],
      isActive: faker.datatype.boolean({ probability: 0.8 }),
      avatar: faker.image.avatarGitHub(),
    });
  }

  return users;
}
