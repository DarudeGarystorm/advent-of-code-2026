const mapInputToOperations: (input: string) => (((n: number) => number))[] = (input: string) =>
  input
    .split(' ')
    .map((button) => {
      // convert to octal
      if (button == '[oct]') {
        return (n: number) => Number.parseInt(n.toString(8), 10);
      }

      // remove last
      if (button == '[bksp]') {
        return (n: number) => Math.floor(n / 10);
      }

      // swap
      if (button.includes('->')) {
        return (n: number) => parseInt(n.toString(10).replaceAll(button.charAt(1), button.charAt(4)));
      }

      // multiply
      if (button.startsWith('[*')) {
        const num = parseInt(button.charAt(2), 10);
        return (n: number) => n * num;
      }

      // divide
      if (button.startsWith('[/')) {
        const num = parseInt(button.charAt(2), 10);
        return (n: number) => Math.floor(n / num);
      }

      // append
      return (n: number) => parseInt(n + button.charAt(1), 10);
    });

export const part1 = (program: string): number => {
  const ops = mapInputToOperations(program);
  
  const possibilities = [{
    value: 0,
    steps: 0
  }];

  for (let i = 0; i < 3; i++) {
    for (const values of possibilities.filter(p => p.steps == i)) {
      ops.forEach(op => {
        const next = {
          value: op(values.value),
          steps: i + 1,
        };
        if (!possibilities.some(p => p.value == next.value)) {
          possibilities.push(next);
        }
      })
    }
  }

  console.log(possibilities);

  return possibilities.map(p => p.value).reduce((p: number, v: number) => p + v, 0);
};

export const part2 = (program: string): number => {
  const ops = mapInputToOperations(program);
  
  const possibilities = [{
    value: 0,
    steps: 0
  }];

  let keepGoing = true;

  for (let i = 0; keepGoing; i++) {
    let preLength = possibilities.length;

    for (const values of possibilities.filter(p => p.steps == i)) {
      ops.forEach(op => {
        const next = {
          value: op(values.value),
          steps: i + 1,
        };

        if (next.value < 10000 && !possibilities.some(p => p.value == next.value)) {
          possibilities.push(next);
        }
      })
    }

    keepGoing = possibilities.length != preLength;
  }

  console.log(possibilities);

  return possibilities.map(p => p.value).reduce((p: number, v: number) => p + v, 0);
}