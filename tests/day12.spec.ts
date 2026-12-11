import { part1, part2 } from "@src/day12";

describe('day12', () => {
  it('part 1, sample', () => {
    expect(part1(true)).toBe(2);
  });

  it('part 1', () => {
    expect(part1(false)).toBe(463);
  });

  it('part 2, sample', () => {
    expect(part2(true)).toBe(0);
  });

  it('part 2', () => {
    expect(part2(false)).toBe(0);
  });
});
