import { readLines } from "./shared/line-reader";

const LETTERS = ['#', '.']
const SHAPE = 0;
const EMPTY = 1;

type Shape = {
    height: number, 
    length: number, 
    size: number,
    grid: Int8Array
}

type Region = {
    rows: number, 
    cols: number, 
    plan: number[]
    size: number,
    canFit: number,
}


const toShape = (lines: string[]): Shape => {
    const cols = lines[0].length;
    const grid = new Int8Array(lines.length * cols);

    let size = 0;
    for (let row = 0; row < lines.length; row++) {
        for (let col = 0; col < cols; col++) {
            const letter = LETTERS.indexOf(lines[row][col]);
            if (letter === SHAPE) {
                size++;
            }
            
            grid[row * cols + col] = letter;
        }
    }

    return {height: lines.length, length: cols, grid, size};
}

const drawShape = (shape: Shape): string => {
    return Array.from({ length: shape.height }, (_, r) => 
          Array.from(
              shape.grid.subarray(r * shape.length, (r+1) * shape.length), 
              v => LETTERS[v] ?? '?'
          ).join(' ')).join("\n")
}

const toRegion = (line: string): Region => {
    const [size, plan] = line.split(': ');
    const [cols, rows] = size.split('x').map(n => +n);

    return {
        rows, 
        cols, 
        plan: plan.split(' ').map(n => +n), 
        size: rows * cols ,
        canFit: Math.floor(rows / 3) * Math.floor(cols / 3)
    }
}

const canFit = (region: Region, shapes: Shape[]): boolean => {
    const toFit: Shape[] = [];

    for (let i = 0; i < region.plan.length; i++) {
        for (let j = 0; j < region.plan[i]; j++) {
            toFit.push(shapes[i]);
        }
    }

    if (region.canFit >= toFit.length) {
        return true;
    }

    const spaceNeeded  = toFit.reduce((a, b) => a + b.size, 0);
    if (region.size < spaceNeeded) {
        return false;
    }

    console.log('region', region, 'toFit', toFit, 'spaceNeeded', spaceNeeded);

    return false;
}

export const part1 = (sample: boolean): number => {
    const lines = readLines(12, 1, sample);

    const shapes: Shape[] = [];
    const regions: Region[] = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (/^\d\:$/.test(line))  {
            shapes.push(toShape(lines.slice(i + 1, i + 4)));
            i += 4;
        } else if (/\d+x\d+\:/.test(line)) {
            regions.push(toRegion(line));
        }
    }

    return regions.map(region => canFit(region, shapes)).filter(r => r).length;
}

export const part2 = (sample: boolean): number => {
    return 0;
}
