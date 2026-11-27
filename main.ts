// Influence — a tiny CLI with an ambivalent relationship to deadlines.
// Prints one sentence, optionally shouted in uppercase.

const LINE = 'I have never once met a deadline, though I am told I have deeply influenced several.';
let parsedFlags = null;

function usage() {
  return [
    'Usage: node main.ts [--shout] [--help]',
    '',
    'Options:',
    '  --shout  Print the line in uppercase.',
    '  --help   Show this help message.',
  ].join('\n');
}

function renderLine(shout) {
  if (shout) {
    return LINE.toUpperCase();
  }

  return LINE;
}

function parseArgs(args) {
  const flags = new Set();
  let optionsEnded = false;

  for (const arg of args) {
    if (!optionsEnded && arg === '--') {
      optionsEnded = true;
      continue;
    }

    if (optionsEnded) {
      throw new Error(`Unexpected positional argument: ${arg}`);
    }

    if (arg === '--shout') {
      flags.add('--shout');
      continue;
    }

    if (arg === '--help' || arg === '-h') {
      flags.add('--help');
      continue;
    }

    throw new Error(`Unknown argument: ${arg}`);
  }

  return flags;
}

function getFlags() {
  if (parsedFlags === null) {
    parsedFlags = parseArgs(process.argv.slice(2));
  }

  return parsedFlags;
}

function hasFlag(flag) {
  return getFlags().has(flag);
}

function main() {
  if (hasFlag('--help')) {
    console.error(usage());
    process.exit(0);
  }

  console.log(renderLine(hasFlag('--shout')));
}

try {
  main();
} catch (error) {
  console.error(error.message);
  console.error(usage());
  process.exit(1);
}
