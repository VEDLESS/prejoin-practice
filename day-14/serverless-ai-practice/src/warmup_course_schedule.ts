/**
 * Day 14 Coding Warm-Up: Course Schedule
 * Determine if numCourses courses can be finished given [course, prerequisite] pairs
 * using Kahn's BFS topological sort cycle detection.
 */

export function canFinish(
  numCourses: number,
  prerequisites: readonly (readonly [number, number])[]
): boolean {
  if (numCourses <= 0) {
    return true;
  }

  const inDegree = new Array<number>(numCourses).fill(0);
  const adjacency: number[][] = Array.from({ length: numCourses }, () => []);

  for (const [course, prereq] of prerequisites) {
    adjacency[prereq]!.push(course);
    inDegree[course]! += 1;
  }

  const queue: number[] = [];
  for (let course = 0; course < numCourses; course += 1) {
    if (inDegree[course] === 0) {
      queue.push(course);
    }
  }

  let visited = 0;
  let head = 0;
  while (head < queue.length) {
    const current = queue[head]!;
    head += 1;
    visited += 1;

    for (const nextCourse of adjacency[current]!) {
      inDegree[nextCourse]! -= 1;
      if (inDegree[nextCourse] === 0) {
        queue.push(nextCourse);
      }
    }
  }

  return visited === numCourses;
}
