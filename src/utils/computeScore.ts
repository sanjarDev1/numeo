import type { User } from "../types/user";

export function computePerformanceScore(user: User): number {
  let hash = 0;
  const str = user.id + user.email + user.firstName + user.lastName;

  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }

  let score = Math.abs(hash);
  for (let i = 0; i < 500; i++) {
    score = Math.sin(score * 0.001) * 1000 + Math.cos(score * 0.002) * 500;
    score = Math.abs(score);
  }

  const tenureDays =
    (Date.now() - new Date(user.joinDate).getTime()) / (1000 * 60 * 60 * 24);
  const tenureBonus = Math.min(tenureDays / 3650, 1) * 20;
  const ageBonus = ((user.age - 18) / (65 - 18)) * 10;
  const salaryFactor = ((user.salary - 30_000) / (200_000 - 30_000)) * 15;
  const activeBonus = user.isActive ? 10 : 0;

  const rawScore =
    (score % 45) + tenureBonus + ageBonus + salaryFactor + activeBonus;
  return Math.round(Math.min(Math.max(rawScore, 0), 100) * 10) / 10;
}
