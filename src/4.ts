const isMatch = (instructions: string, barcode: string): boolean => {
  for (let i = 0; i < instructions.length; i++) {
    let iColor = instructions[i];

    for (let b = i; b < barcode.length; b += instructions.length) {
      const bColor = barcode[b];
      if (bColor === '?') {
        continue;
      }

      if (iColor === '?') {
        iColor = bColor;
      } else if (iColor !== bColor) {
        return false;
      }
    }
  }

  return true;
};

export const part1 = (program: string): number => {
  let count = 0;

  const barcodes = program.split('\n');

  for (const barcode of barcodes) {
    for (let i = 1; i <= barcode.length; i++) {
      const instructions = barcode.slice(0, i);

      if (isMatch(instructions, barcode)) {
        count += i;
        break;
      }
    }
  }

  return count;
};

export const part2 = (program: string): number => {
  return part1(program.replaceAll('\n', ''))
};